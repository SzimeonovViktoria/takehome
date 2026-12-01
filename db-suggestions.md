# Adatbázis struktúra módosítás javaslatok

<!-- ez a fájl egy nem kötelező feladat része -->

1. **Hiányzó kulcsok:**
   - A `maximum_temperatures`, `minimum_temperatures` és `precipitation` táblákban nincsenek elsődleges kulcsok. Mindhárom táblában a `city_id` és a `date` mezőket használnám közös elsődleges kulcsként.
   - A `city_id` mezőt összekapcsolnám a `cities` tábla `id` mezőjével, így biztosítható, hogy csak létező városhoz tartozzon időjárási adat.

2. **Hiányzó indexek:**
   - A táblákban nincsenek indexek. A `city_id` és `date` mezők indexelése gyorsabbá tenné a lekérdezéseket.

3. **Hiányzó mérési adatok:**
   - Több helyen `-999` érték szerepel, ami valószínűleg hiányzó mérési adatot jelent. Ezeket `NULL` értékkel tárolnám, így nem befolyásolnák a számításokat.

4. **Negatív csapadékértékek:**
   - A `precipitation` táblában nagyon sok negatív érték található. Ezeket ellenőrizni kellene, mert a csapadékmennyiség nem lehet negatív.

5. **Duplikált városnév:**
   - A `cities` táblában Szombathely kétszer szerepel, ráadásul eltérő régióval. Ellenőrizni kellene, hogy ez szándékos-e.
   
6. **Automatikus azonosító:**
   - A `cities` tábla `id` mezőjén nincs `AUTO_INCREMENT`. Ezt beállítanám, hogy új város hozzáadásakor az adatbázis automatikusan adjon neki azonosítót.