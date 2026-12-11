// Asset: space_base_hydroponics_bay | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark (24-34m Pressurized Biodome & Aero-Spire Complex)
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'space_base_hydroponics_bay',
    name: 'Space Base Hydroponics Bay',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['space', 'scifi', 'hydroponics', 'biodome', 'base', 'greenhouse', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasNutrientSilos: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lunar Biodome Bay',
            values: { colorway: 'lunar_white', accentColor: '', spireRatio: 1.0, hasNutrientSilos: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Compact Pod',
            values: { colorway: 'mars_ochre', accentColor: '', spireRatio: 0.85, hasNutrientSilos: false, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Colony Conservatory',
            values: { colorway: 'lunar_white', accentColor: '', spireRatio: 1.15, hasNutrientSilos: true, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'UV Night Cycle',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', spireRatio: 1.05, hasNutrientSilos: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mars Open Perimeter',
            values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', spireRatio: 0.95, hasNutrientSilos: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['space_base_airlock_corridor', 'lunar_rover_cargo_hauler', 'orbital_solar_relay_tower', 'eva_botanist_astronaut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_slate'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const hasNutrientSilos = options.hasNutrientSilos !== undefined ? Boolean(options.hasNutrientSilos) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasNutrientSilos, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: {
            hull: '#E6ECF2', frame: '#3B4452', plinth: '#5F6773', alloy: '#C4CDD8',
            foliage: '#46A64C', foliageAlt: '#74CC54', glass: '#8FD3F4', glow: '#00E5FF'
        },
        mars_ochre: {
            hull: '#E3CFC0', frame: '#473D38', plinth: '#7C5846', alloy: '#D4A24C',
            foliage: '#4AA046', foliageAlt: '#82C84E', glass: '#9CE0E8', glow: '#FF9E2C'
        },
        orbital_slate: {
            hull: '#68768A', frame: '#29303B', plinth: '#424A56', alloy: '#B8C4D0',
            foliage: '#389E5E', foliageAlt: '#5CD682', glass: '#7BC8F6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padW: 15.0 * S, padH: 0.46 * S,
        plinthW: 13.8 * S, plinthH: 1.42 * S,
        deckW: 10.8 * S, deckH: 2.85 * S, deckD: 10.8 * S,
        rDome: 4.95 * S, domeH: 8.55 * S,
        rCollar: 3.45 * S, collarH: 1.75 * S,
        rSpireBot: 2.55 * S, rSpireTop: 1.46 * S, spireH: 9.25 * S * spireRatio,
        capH: 5.15 * S * spireRatio,
        rColumn: 0.82 * S,
        rSilo: 1.05 * S, siloH: 6.4 * S
    });

    const matHull = makeMat('mat_hydro_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_hydro_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matPlinth = makeMat('mat_hydro_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matAlloy = makeMat('mat_hydro_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFoliage = makeMat('mat_hydro_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matFoliageAlt = makeMat('mat_hydro_foliage_alt', 'cloth_accent', {
        color: pal.foliageAlt, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matSoil = makeMat('mat_hydro_soil', 'stone_mineral', {
        color: '#463A32', roughness: 0.90, metalness: 0.02
    });
    const matGlass = makeMat('mat_hydro_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_hydro_grow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hydro_hull) matByName.mat_hydro_hull.color.set(p.hull);
        if (matByName.mat_hydro_frame) matByName.mat_hydro_frame.color.set(p.frame);
        if (matByName.mat_hydro_plinth) matByName.mat_hydro_plinth.color.set(p.plinth);
        if (matByName.mat_hydro_alloy) matByName.mat_hydro_alloy.color.set(p.alloy);
        if (matByName.mat_hydro_foliage) matByName.mat_hydro_foliage.color.set(p.foliage);
        if (matByName.mat_hydro_foliage_alt) matByName.mat_hydro_foliage_alt.color.set(p.foliageAlt);
        if (matByName.mat_hydro_glass) matByName.mat_hydro_glass.color.set(p.glass);
        if (matByName.mat_hydro_grow_glow) {
            matByName.mat_hydro_grow_glow.color.set(g);
            setDayEmissive(matByName.mat_hydro_grow_glow, g, 0.38);
            setNightEmissive(matByName.mat_hydro_grow_glow, g, 1.65);
        }
    });

    // 1. Stepped Armored Foundation Pad & Plinth (>= 0.025m tier steps)
    const basePad = makeMesh('hydro_foundation_pad', makeRoundedBox(L.padW, L.padH, L.padW, 0.12 * S, 1, 2.5), matFrame);
    basePad.position.set(0, L.padH * 0.5, 0);
    animGroup.add(basePad);

    const plinth = markNamedPart(makeMesh('hydro_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckBaseY = L.plinthH - 0.04 * S;
    const baseDeck = markNamedPart(makeMesh('hydro_bulkhead_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.22 * S, 2, 2.5, 0.94)), matHull));
    baseDeck.position.set(0, deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(baseDeck);

    const deckCornice = makeMesh('hydro_deck_cornice', makeRoundedBox(L.deckW * 0.96 + 0.36 * S, 0.32 * S, L.deckD * 0.96 + 0.36 * S, 0.08 * S, 1, 2.5), matFrame);
    deckCornice.position.set(0, deckBaseY + L.deckH - 0.10 * S, 0);
    animGroup.add(deckCornice);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.15 * S, L.deckH + 0.22 * S, 1.15 * S, 0.12 * S, 1, 2.5, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`hydro_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matFrame);
            b.position.set(sx * (L.deckW * 0.47), deckBaseY + (L.deckH + 0.22 * S) * 0.5 - 0.04 * S, sz * (L.deckD * 0.47));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 2. Front Pressurized Airlock Vestibule (+Z) & 512px Bio-Bay Plaque
    const airlockZ = L.deckD * 0.5 + 0.42 * S;
    const airlock = markNamedPart(makeMesh('hydro_front_airlock', makeRecessedPanel(3.4 * S, 2.55 * S, 1.35 * S, 0.36 * S, 0.62 * S, 0.06 * S), matFrame));
    airlock.position.set(0, deckBaseY + 1.28 * S, airlockZ);
    animGroup.add(airlock);

    const blastDoor = makeMesh('hydro_airlock_blast_door', makeRoundedBox(2.45 * S, 1.82 * S, 0.14 * S, 0.04 * S, 1, 2.5), matAlloy);
    blastDoor.position.set(0, deckBaseY + 1.26 * S, airlockZ + 0.08 * S);
    animGroup.add(blastDoor);

    const doorLight = makeMesh('hydro_airlock_status_bar', makeRoundedBox(1.85 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlow, false);
    doorLight.position.set(0, deckBaseY + 2.34 * S, airlockZ + 0.68 * S);
    animGroup.add(doorLight);

    const airlockHood = makeMesh('hydro_airlock_canopy', makeRoundedBox(3.75 * S, 0.22 * S, 1.55 * S, 0.06 * S, 1, 2.5), matHull);
    airlockHood.position.set(0, deckBaseY + 2.66 * S, airlockZ + 0.18 * S);
    airlockHood.rotation.x = 0.14;
    animGroup.add(airlockHood);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`hydro_airlock_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 1.48 * S, deckBaseY + 1.78 * S, L.deckD * 0.5], [sx * 1.48 * S, deckBaseY + 2.54 * S, airlockZ + 0.78 * S], 0.07 * S, matAlloy, { parent: animGroup, embed: 0.05 * S });
    }

    const matSign = makeCanvasDecal('mat_hydro_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.alloy;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.foliage;
        ctx2d.beginPath();
        ctx2d.arc(76, h * 0.5, 42, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BIO-BAY 04', 142, h * 0.38, w - 168);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HYDROPONICS SECTOR', 142, h * 0.70, w - 168);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.12, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('hydro_airlock_plaque', airlock, matSign, [2.75 * S, 0.78 * S], { face: '+z', offsetUV: [0, 0.92 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    // 3. Rear Heat-Exchanger Radiator Bank & Service Hatch (-Z, back_34 polish)
    const rearHatch = markNamedPart(makeMesh('hydro_rear_service_hatch', makeRecessedPanel(2.6 * S, 2.0 * S, 0.95 * S, 0.28 * S, 0.45 * S, 0.05 * S, { face: '-z' }), matFrame));
    rearHatch.position.set(0, deckBaseY + 1.05 * S, -(L.deckD * 0.5 + 0.26 * S));
    animGroup.add(rearHatch);

    const radFinGeo = makeRoundedBox(0.18 * S, 2.15 * S, 0.85 * S, 0.04 * S, 1, 2.5);
    for (const [ri, rx] of [-3.3, -2.55, 2.55, 3.3].entries()) {
        const fin = makeMesh(`hydro_radiator_fin_${ri + 1}`, radFinGeo, matAlloy);
        fin.position.set(rx * S, deckBaseY + 1.38 * S, -(L.deckD * 0.5 + 0.36 * S));
        animGroup.add(fin);
    }
    radFinGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`hydro_rear_coolant_pipe_${sx > 0 ? 'l' : 'r'}`, [sx * 2.95 * S, deckBaseY + 0.55 * S, -(L.deckD * 0.5 + 0.42 * S)], [sx * 2.95 * S, deckBaseY + L.deckH + 0.22 * S, -(L.deckD * 0.42)], 0.14 * S, matAlloy, { parent: animGroup, embed: 0.06 * S });
    }

    // 4. Main Pressurized Biodome Conservatory (Glass Shell + Geodesic Ribs)
    const domeBaseY = deckBaseY + L.deckH - 0.04 * S;
    const evalDomeR = (t) => {
        const a = t * Math.PI * 0.48;
        return L.rCollar * 0.92 + (L.rDome - L.rCollar * 0.92) * Math.cos(a * 0.95);
    };

    const domeRing = makeMesh('hydro_dome_base_ring', makeLatheProfile([
        [0, 0], [L.rDome + 0.34 * S, 0], [L.rDome + 0.34 * S, 0.42 * S],
        [L.rDome + 0.14 * S, 0.58 * S], [0, 0.58 * S]
    ], 24), matFrame);
    domeRing.position.set(0, domeBaseY, 0);
    animGroup.add(domeRing);

    const domePts = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        domePts.push([evalDomeR(t), t * L.domeH]);
    }
    domePts.push([0, L.domeH]);
    const domeGlass = markNamedPart(makeMesh('hydro_main_biodome_glass', makeLatheProfile(domePts, 24), matGlass, false));
    domeGlass.position.set(0, domeBaseY + 0.18 * S, 0);
    animGroup.add(domeGlass);

    for (let rIdx = 0; rIdx < 8; rIdx++) {
        const ang = (rIdx / 8) * Math.PI * 2 + Math.PI / 8;
        const ribCurve = [];
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const r = evalDomeR(t) + 0.10 * S;
            ribCurve.push([Math.cos(ang) * r, domeBaseY + 0.18 * S + t * L.domeH, Math.sin(ang) * r]);
        }
        const ribGeo = makeTaperedTube(ribCurve, 0.15 * S, 10, 6, { profile: 'rect' });
        animGroup.add(makeMesh(`hydro_dome_rib_${rIdx + 1}`, ribGeo, matFrame));
        ribGeo.dispose();
    }

    for (const [li, lt] of [0.36, 0.72].entries()) {
        const rLat = evalDomeR(lt) + 0.08 * S;
        const latRing = makeMesh(`hydro_dome_lat_ring_${li + 1}`, new THREE.TorusGeometry(rLat, 0.11 * S, 6, 24), matAlloy);
        latRing.rotation.x = Math.PI * 0.5;
        latRing.position.set(0, domeBaseY + 0.18 * S + lt * L.domeH, 0);
        animGroup.add(latRing);
    }

    // 5. Interior Hydroponic Column, 3 Terraced Grow-Beds, Foliage & UV Halo Rings
    const colMesh = markNamedPart(makeMesh('hydro_central_nutrient_core', makeLatheProfile([
        [0, 0], [L.rColumn * 1.22, 0], [L.rColumn, 0.65 * S], [L.rColumn, L.domeH - 0.3 * S], [L.rColumn * 1.15, L.domeH], [0, L.domeH]
    ], 16), matAlloy));
    colMesh.position.set(0, domeBaseY + 0.12 * S, 0);
    animGroup.add(colMesh);

    for (const [gi, gt] of [0.28, 0.62].entries()) {
        const gBand = makeMesh(`hydro_core_glow_ring_${gi + 1}`, new THREE.TorusGeometry(L.rColumn + 0.06 * S, 0.08 * S, 6, 16), matGlow, false);
        gBand.rotation.x = Math.PI * 0.5;
        gBand.position.set(0, domeBaseY + 0.25 * S + gt * L.domeH, 0);
        animGroup.add(gBand);
    }

    const tierConfigs = [
        { yOff: 0.95 * S, rOuter: 3.85 * S, rInner: 1.55 * S, plants: 6, rPlant: 2.75 * S },
        { yOff: 3.15 * S, rOuter: 3.40 * S, rInner: 1.35 * S, plants: 4, rPlant: 2.38 * S },
        { yOff: 5.35 * S, rOuter: 2.65 * S, rInner: 1.15 * S, plants: 4, rPlant: 1.92 * S }
    ];
    const plantBlobGeo = makeSmoothBlob(0.68 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.25, scaleY: 0.84, scaleZ: 1.15, seed: 17 });
    for (let ti = 0; ti < tierConfigs.length; ti++) {
        const tc = tierConfigs[ti];
        const ty = domeBaseY + tc.yOff;
        const trough = makeMesh(`hydro_grow_trough_${ti + 1}`, new THREE.TorusGeometry((tc.rOuter + tc.rInner) * 0.5, (tc.rOuter - tc.rInner) * 0.38, 6, 18), matHull);
        trough.rotation.x = Math.PI * 0.5;
        trough.scale.set(1, 1, 0.38);
        trough.position.set(0, ty, 0);
        animGroup.add(trough);

        const soilRing = makeMesh(`hydro_grow_soil_${ti + 1}`, new THREE.TorusGeometry((tc.rOuter + tc.rInner) * 0.5, (tc.rOuter - tc.rInner) * 0.30, 6, 16), matSoil);
        soilRing.rotation.x = Math.PI * 0.5;
        soilRing.scale.set(1, 1, 0.26);
        soilRing.position.set(0, ty + 0.16 * S, 0);
        animGroup.add(soilRing);

        for (let si = 0; si < 4; si++) {
            const sa = (si / 4) * Math.PI * 2 + ti * 0.35;
            makeStrutBetween(`hydro_tray_strut_${ti + 1}_${si + 1}`, [Math.cos(sa) * L.rColumn * 0.9, ty - 0.55 * S, Math.sin(sa) * L.rColumn * 0.9], [Math.cos(sa) * tc.rPlant, ty - 0.04 * S, Math.sin(sa) * tc.rPlant], 0.09 * S, matFrame, { parent: animGroup, embed: 0.05 * S });
        }

        for (let pi = 0; pi < tc.plants; pi++) {
            const pa = (pi / tc.plants) * Math.PI * 2 + ti * 0.52;
            const pMat = (pi + ti) % 2 === 0 ? matFoliage : matFoliageAlt;
            const plant = makeMesh(`hydro_crop_cluster_${ti + 1}_${pi + 1}`, plantBlobGeo, pMat);
            const pScale = 0.85 + rand() * 0.30;
            plant.scale.set(pScale, pScale * (0.85 + rand() * 0.25), pScale);
            plant.position.set(Math.cos(pa) * tc.rPlant, ty + 0.44 * S, Math.sin(pa) * tc.rPlant);
            plant.rotation.set((rand() - 0.5) * 0.12, pa, (rand() - 0.5) * 0.12);
            animGroup.add(plant);
        }
    }
    plantBlobGeo.dispose();

    for (const [ui, uy, ur] of [[1, 2.35 * S, 3.05 * S], [2, 4.55 * S, 2.48 * S]]) {
        const uvHalo = makeMesh(`hydro_uv_grow_ring_${ui}`, new THREE.TorusGeometry(ur, 0.07 * S, 6, 18), matGlow, false);
        uvHalo.rotation.x = Math.PI * 0.5;
        uvHalo.position.set(0, domeBaseY + uy, 0);
        animGroup.add(uvHalo);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`hydro_uv_hanger_${ui}_${sx > 0 ? 'l' : 'r'}`, [sx * L.rColumn * 0.9, domeBaseY + uy + 0.28 * S, 0], [sx * ur, domeBaseY + uy, 0], 0.045 * S, matAlloy, { parent: animGroup, embed: 0.04 * S });
        }
    }

    // 6. Mid Observation & Atmospheric Compression Collar
    const collarBaseY = domeBaseY + L.domeH - 0.08 * S;
    const collarMesh = markNamedPart(makeMesh('hydro_mid_compression_collar', makeLatheProfile([
        [0, 0], [L.rCollar + 0.28 * S, 0], [L.rCollar + 0.28 * S, 0.55 * S],
        [L.rCollar, 0.72 * S], [L.rCollar, L.collarH - 0.28 * S],
        [L.rCollar - 0.22 * S, L.collarH], [0, L.collarH]
    ], 20), matHull));
    collarMesh.position.set(0, collarBaseY, 0);
    animGroup.add(collarMesh);

    const collarAccentBand = makeMesh('hydro_collar_glow_ring', new THREE.TorusGeometry(L.rCollar + 0.05 * S, 0.09 * S, 6, 20), matGlow, false);
    collarAccentBand.rotation.x = Math.PI * 0.5;
    collarAccentBand.position.set(0, collarBaseY + L.collarH * 0.58, 0);
    animGroup.add(collarAccentBand);

    const podGeo = makeRoundedBox(0.95 * S, 0.72 * S, 0.85 * S, 0.10 * S, 1, 2.5);
    for (let vi = 0; vi < 4; vi++) {
        const va = (vi / 4) * Math.PI * 2;
        const pod = makeMesh(`hydro_collar_vent_pod_${vi + 1}`, podGeo, matFrame);
        pod.position.set(Math.cos(va) * (L.rCollar + 0.14 * S), collarBaseY + L.collarH * 0.45, Math.sin(va) * (L.rCollar + 0.14 * S));
        pod.rotation.y = -va + Math.PI * 0.5;
        animGroup.add(pod);
    }
    podGeo.dispose();

    // 7. Upper Vertical Aero-Hydroponics Spire + Helical Nutrient Conduit
    const spireBaseY = collarBaseY + L.collarH - 0.06 * S;
    const spireGlass = markNamedPart(makeMesh('hydro_aero_spire_glass', makeLatheProfile([
        [0, 0], [L.rSpireBot, 0], [L.rSpireTop, L.spireH], [0, L.spireH]
    ], 18), matGlass, false));
    spireGlass.position.set(0, spireBaseY, 0);
    animGroup.add(spireGlass);

    const spireCore = makeMesh('hydro_aero_spire_stem', makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.42 * S, L.spireH], [0, L.spireH]
    ], 12), matAlloy);
    spireCore.position.set(0, spireBaseY, 0);
    animGroup.add(spireCore);

    const spirePlantGeo = makeSmoothBlob(0.88 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 29 });
    for (let sp = 0; sp < 3; sp++) {
        const st = 0.22 + sp * 0.27;
        const spMesh = makeMesh(`hydro_spire_canopy_${sp + 1}`, spirePlantGeo, sp % 2 === 0 ? matFoliage : matFoliageAlt);
        const sSc = 1.15 - sp * 0.18;
        spMesh.scale.set(sSc, sSc * 0.88, sSc);
        spMesh.position.set(0, spireBaseY + st * L.spireH, 0);
        spMesh.rotation.y = sp * 1.1;
        animGroup.add(spMesh);
    }
    spirePlantGeo.dispose();

    for (let rb = 0; rb < 4; rb++) {
        const ra = (rb / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(
            `hydro_spire_buttress_${rb + 1}`,
            [Math.cos(ra) * (L.rSpireBot + 0.18 * S), spireBaseY - 0.12 * S, Math.sin(ra) * (L.rSpireBot + 0.18 * S)],
            [Math.cos(ra) * (L.rSpireTop + 0.16 * S), spireBaseY + L.spireH + 0.10 * S, Math.sin(ra) * (L.rSpireTop + 0.16 * S)],
            [0.18 * S, 0.13 * S], matFrame, { parent: animGroup, embed: 0.06 * S }
        );
    }

    const helixGeo = wrapRibbonOnSurface(
        (y, t) => L.rSpireBot + (L.rSpireTop - L.rSpireBot) * t + 0.12 * S,
        spireBaseY + 0.55 * S, spireBaseY + L.spireH - 0.55 * S,
        { turns: 1.5, samples: 28, thickness: 0.13 * S, width: 0.30 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('hydro_helical_nutrient_conduit', helixGeo, matAlloy)));
    helixGeo.dispose();

    // 8. Crown Atmospheric Scrubber Cap, 3 Solar Fins, Asymmetric Comms Dish & Beacon
    const crownBaseY = spireBaseY + L.spireH - 0.06 * S;
    const crownCap = markNamedPart(makeMesh('hydro_crown_scrubber_cap', makeLatheProfile([
        [0, 0], [L.rSpireTop + 0.32 * S, 0], [L.rSpireTop + 0.32 * S, 0.52 * S],
        [L.rSpireTop * 0.88, 1.05 * S], [L.rSpireTop * 0.52, 1.55 * S], [0, 1.68 * S]
    ], 16), matHull));
    crownCap.position.set(0, crownBaseY, 0);
    animGroup.add(crownCap);

    const solarFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(2.25 * S, 0.14 * S, 0.92 * S, 0.04 * S, 1, 2.5));
    for (let sf = 0; sf < 3; sf++) {
        const sfa = (sf / 3) * Math.PI * 2 + Math.PI / 6;
        const fin = makeMesh(`hydro_crown_solar_fin_${sf + 1}`, solarFinGeo, matFrame);
        const rFin = L.rSpireTop + 0.92 * S;
        fin.position.set(Math.cos(sfa) * rFin, crownBaseY + 0.72 * S, Math.sin(sfa) * rFin);
        fin.rotation.y = -sfa;
        fin.rotation.z = 0.24;
        animGroup.add(fin);
    }
    solarFinGeo.dispose();

    // Asymmetric Comms Mast & Parabolic Dish (+X Hero Asymmetry)
    const commX = L.rSpireTop * 0.62;
    makeStrutBetween('hydro_comms_mast', [commX, crownBaseY + 0.45 * S, 0.25 * S], [commX + 0.35 * S, crownBaseY + 2.85 * S, 0.25 * S], 0.08 * S, matAlloy, { parent: animGroup, embed: 0.05 * S });
    const dishMesh = markNamedPart(makeMesh('hydro_comms_dish', makeLatheProfile([
        [0, 0], [0.42 * S, 0.08 * S], [0.82 * S, 0.32 * S], [0.82 * S, 0.40 * S], [0.36 * S, 0.16 * S], [0, 0.08 * S]
    ], 14), matHull));
    dishMesh.position.set(commX + 0.38 * S, crownBaseY + 2.65 * S, 0.32 * S);
    dishMesh.rotation.set(0.68, 0.42, -0.35);
    animGroup.add(dishMesh);

    const mastH = L.capH - 1.55 * S;
    const beaconMast = makeMesh('hydro_beacon_mast', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.09 * S, mastH], [0, mastH]
    ], 10), matAlloy);
    beaconMast.position.set(0, crownBaseY + 1.50 * S, 0);
    animGroup.add(beaconMast);

    const beaconTopY = crownBaseY + 1.50 * S + mastH;
    const beaconOrb = markNamedPart(makeMesh('hydro_aviation_beacon', new THREE.SphereGeometry(0.32 * S, 10, 8), matGlow, false));
    beaconOrb.position.set(0, beaconTopY + 0.16 * S, 0);
    animGroup.add(beaconOrb);

    // 9. Structure Toggle: Twin Pressurized Nutrient Silos (-X) & Telemetry Pod (+X)
    if (hasNutrientSilos) {
        const siloGeo = makeLatheProfile([
            [0, 0], [L.rSilo * 0.92, 0], [L.rSilo, 0.45 * S],
            [L.rSilo, L.siloH - 0.85 * S], [L.rSilo * 0.72, L.siloH - 0.25 * S], [0, L.siloH]
        ], 16);
        const bandGeo = new THREE.TorusGeometry(L.rSilo + 0.04 * S, 0.08 * S, 6, 16);
        for (const [si, zRatio] of [-0.36, 0.36].entries()) {
            const silo = markNamedPart(makeMesh(`hydro_nutrient_silo_${si + 1}`, siloGeo, matHull));
            placeOnPlinth(silo, plinth, { xRatio: -0.78, zRatio, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(silo);
            const band = makeMesh(`hydro_silo_band_${si + 1}`, bandGeo, matFrame);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(silo.position.x, L.plinthH + L.siloH * 0.55, silo.position.z);
            animGroup.add(band);
            makeStrutBetween(
                `hydro_silo_pipe_${si + 1}`,
                [silo.position.x + L.rSilo * 0.5, L.plinthH + L.siloH * 0.72, silo.position.z],
                [-L.rDome * 0.78, domeBaseY + 1.85 * S, silo.position.z * 0.72],
                0.15 * S, matAlloy, { parent: animGroup, embed: 0.08 * S }
            );
        }
        siloGeo.dispose();
        bandGeo.dispose();

        const oxyBox = markNamedPart(makeMesh('hydro_oxygen_scrubber_unit', makeRoundedBox(1.55 * S, 2.35 * S, 2.25 * S, 0.14 * S, 1, 2.5), matFrame));
        placeOnPlinth(oxyBox, plinth, { xRatio: 0.80, zRatio: -0.22, margin: 0.28 * S, embed: 0.04 * S });
        animGroup.add(oxyBox);
        makeStrutBetween('hydro_oxygen_conduit', [oxyBox.position.x - 0.55 * S, oxyBox.position.y + 0.65 * S, oxyBox.position.z], [L.deckW * 0.44, deckBaseY + 1.95 * S, oxyBox.position.z], 0.16 * S, matAlloy, { parent: animGroup, embed: 0.08 * S });
    }

    // 10. Structure Toggle: 4 Perimeter Floodlight Stanchions
    if (hasFloodlights) {
        const stanchionGeo = makeRoundedBox(0.46 * S, 1.05 * S, 0.46 * S, 0.07 * S, 1, 2.5, 0.85);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`hydro_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, stanchionGeo, matFrame);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.26 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`hydro_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.58 * S, post.position.z);
            animGroup.add(lens);
        }
        stanchionGeo.dispose();
        lensGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, airlockZ + 0.85 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, beaconTopY + 0.55 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('pipe_port_1', animGroup, [-(L.deckW * 0.5 + 0.15 * S), deckBaseY + 1.2 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, baseDeck], { name: 'col_hydro_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(domeGlass, { name: 'col_hydro_dome', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spireGlass, crownCap], { name: 'col_hydro_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}