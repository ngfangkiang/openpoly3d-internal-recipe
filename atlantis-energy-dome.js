// Asset: atlantis_energy_dome | Pack: underwater | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Atlantean sanctuary dome with stepped sea-stone plinth, 8 fluted columns,
// translucent aqua barrier shell, spinning crystal core_pivot, recessed entry vestibule & coral outcrop.

export const meta = {
    id: 'atlantis_energy_dome',
    name: 'Atlantis Energy Dome',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'energy_core', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['atlantis', 'underwater', 'dome', 'energy', 'temple', 'sanctuary', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orichalcum_aqua', options: ['orichalcum_aqua', 'abyssal_obsidian', 'coral_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRadius: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        domeHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasOuterPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orichalcum Aqua Dome',
            values: { colorway: 'orichalcum_aqua', accentColor: '', domeRadius: 3.2, domeHeightRatio: 1.0, hasOuterPylons: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reef Shrine',
            values: { colorway: 'coral_pearl', accentColor: '', domeRadius: 2.8, domeHeightRatio: 0.85, hasOuterPylons: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Dome',
            values: { colorway: 'orichalcum_aqua', accentColor: '', domeRadius: 3.6, domeHeightRatio: 1.15, hasOuterPylons: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Abyssal Night Core',
            values: { colorway: 'abyssal_obsidian', accentColor: '#00E5FF', domeRadius: 3.2, domeHeightRatio: 1.05, hasOuterPylons: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Sanctuary Hall',
            values: { colorway: 'coral_pearl', accentColor: '#FF9E2C', domeRadius: 3.4, domeHeightRatio: 0.9, hasOuterPylons: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['atlantis_crystal_obelisk', 'atlantis_coral_archway', 'atlantis_guardian_golem', 'atlantis_trident_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orichalcum_aqua', 'abyssal_obsidian', 'coral_pearl'], 'orichalcum_aqua');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRadius = clamp(options.domeRadius, 2.8, 3.6, 3.2);
    const domeHeightRatio = clamp(options.domeHeightRatio, 0.85, 1.15, 1.0);
    const hasOuterPylons = options.hasOuterPylons !== undefined ? Boolean(options.hasOuterPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRadius, domeHeightRatio, hasOuterPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orichalcum_aqua: {
            stone: '#D6D9DF',
            basalt: '#3F4B5C',
            bronze: '#D4A24C',
            coral: '#E06D68',
            glass: '#7CE4F8',
            glow: '#00E5FF'
        },
        abyssal_obsidian: {
            stone: '#485466',
            basalt: '#222A36',
            bronze: '#B8C4D0',
            coral: '#8B5CF6',
            glass: '#4FD1F0',
            glow: '#00F0FF'
        },
        coral_pearl: {
            stone: '#ECE4D8',
            basalt: '#5D6674',
            bronze: '#D89B58',
            coral: '#F0786C',
            glass: '#96E8F6',
            glow: '#38F2D6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orichalcum_aqua;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDome = domeRadius * S;
    const L = strictLayout({
        S,
        rPlinth: rDome + 1.25 * S,
        plinthH: 0.48 * S,
        rTier2: rDome + 0.62 * S,
        tier2H: 0.44 * S,
        rFloor: rDome + 0.16 * S,
        floorH: 0.10 * S,
        rColRing: rDome + 0.08 * S,
        colH: 2.35 * S,
        rDome,
        domeH: rDome * 0.92 * domeHeightRatio,
        rOculus: rDome * 0.28,
        rPylonRing: rDome + 0.96 * S,
        pylonH: 2.15 * S,
        hasOuterPylons
    });

    const deckY = L.plinthH + L.tier2H;
    const colBaseY = deckY - 0.03 * S;
    const architraveY = colBaseY + L.colH;
    const domeApexY = architraveY + L.domeH;

    const matStone = makeMat('mat_atl_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_atl_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.84,
        metalness: 0.04,
        weathering: 'subtle'
    });
    const matBronze = makeMat('mat_atl_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCoral = makeMat('mat_atl_coral', 'organic_skin', {
        color: pal.coral,
        roughness: 0.56,
        metalness: 0.04,
        microKind: 'scales'
    });
    const matGlass = makeMat('mat_atl_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.24,
        nightUseAccent: true
    });
    const matCore = makeMat('mat_atl_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.72, pulseAmpRange: [0.85, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orichalcum_aqua;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atl_stone) matByName.mat_atl_stone.color.set(p.stone);
        if (matByName.mat_atl_basalt) matByName.mat_atl_basalt.color.set(p.basalt);
        if (matByName.mat_atl_bronze) matByName.mat_atl_bronze.color.set(p.bronze);
        if (matByName.mat_atl_coral) matByName.mat_atl_coral.color.set(p.coral);
        if (matByName.mat_atl_glass) {
            matByName.mat_atl_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_atl_glass, g, 0.06);
            setNightEmissive(matByName.mat_atl_glass, g, 0.24);
        }
        if (matByName.mat_atl_core) {
            matByName.mat_atl_core.color.set(g);
            setDayEmissive(matByName.mat_atl_core, g, 0.48);
            setNightEmissive(matByName.mat_atl_core, g, 1.65);
        }
    });

    // 1. Stepped circular sea-stone plinth & Atlantean mosaic deck
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.14 * S, L.plinthH],
        [0, L.plinthH]
    ], 24);
    const plinthBase = markNamedPart(makeMesh('dome_plinth_base', plinthGeo, matBasalt));
    animGroup.add(plinthBase);

    const tier2Geo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rTier2, L.plinthH - 0.02 * S],
        [L.rTier2, deckY - 0.08 * S],
        [L.rTier2 - 0.10 * S, deckY],
        [0, deckY]
    ], 24);
    const plinthTier2 = markNamedPart(makeMesh('dome_plinth_tier2', tier2Geo, matStone));
    animGroup.add(plinthTier2);

    const floorGeo = makeLatheProfile([
        [0, deckY - 0.02 * S],
        [L.rFloor, deckY - 0.02 * S],
        [L.rFloor - 0.05 * S, deckY + L.floorH],
        [0, deckY + L.floorH]
    ], 24);
    const floorDeck = markNamedPart(makeMesh('dome_floor_deck', floorGeo, matBasalt));
    animGroup.add(floorDeck);

    const matMosaic = makeCanvasDecal('mat_atl_mosaic', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.basalt,
            primaryColor: pal.bronze,
            accentColor: glowHex
        });
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.42,
        metalness: 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });
    const mosaicDia = (L.rFloor - 0.22 * S) * 1.72;
    mountSurfaceDecal('dome_floor_mosaic', floorDeck, matMosaic, [mosaicDia, mosaicDia], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.012 * S,
        parent: animGroup
    });

    // 2. Front entry vestibule (+Z), pediment, crest decal, steps & braziers
    const entryZ = L.rColRing + 0.12 * S;
    const vestibule = markNamedPart(makeMesh(
        'dome_entry_vestibule',
        makeRecessedPanel(1.78 * S, 2.22 * S, 0.72 * S, 0.24 * S, 0.42 * S, 0.04 * S),
        matStone
    ));
    vestibule.position.set(0, colBaseY + 1.11 * S, entryZ);
    animGroup.add(vestibule);

    const pedimentPts = [
        [-1.18 * S, 0],
        [1.18 * S, 0],
        [0.98 * S, 0.18 * S],
        [0, 0.68 * S],
        [-0.98 * S, 0.18 * S]
    ];
    const pediment = markNamedPart(makeMesh(
        'dome_entry_pediment',
        bakeConvexEdgeHighlight(makeBeveledExtrude(pedimentPts, 0.84 * S, 0.04 * S, { axis: 'z', cornerRadius: 0.03 * S })),
        matBronze
    ));
    pediment.position.set(0, colBaseY + 2.18 * S, entryZ);
    animGroup.add(pediment);

    const matCrest = makeCanvasDecal('mat_atl_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.basalt,
            primaryColor: pal.bronze,
            accentColor: glowHex
        });
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('dome_entry_crest', vestibule, matCrest, [0.46 * S, 0.46 * S], {
        face: '+z',
        shape: 'circle',
        offsetUV: [0, 0.86 * S],
        surfaceOffset: 0.012 * S,
        parent: animGroup
    });

    const step1 = makeMesh('dome_entry_step_1', makeRoundedBox(2.35 * S, 0.24 * S, 0.52 * S, 0.04 * S, 2, 2.4), matStone);
    step1.position.set(0, L.plinthH + 0.12 * S, L.rTier2 + 0.18 * S);
    const step2 = makeMesh('dome_entry_step_2', makeRoundedBox(1.96 * S, 0.22 * S, 0.44 * S, 0.04 * S, 2, 2.4), matStone);
    step2.position.set(0, L.plinthH + 0.34 * S, L.rTier2 - 0.12 * S);
    animGroup.add(step1, step2);

    const brazierGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.20 * S, 0.16 * S],
        [0.14 * S, 0.56 * S],
        [0.26 * S, 0.72 * S],
        [0.22 * S, 0.82 * S],
        [0, 0.78 * S]
    ], 12);
    const brazierOrbGeo = new THREE.SphereGeometry(0.16 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const bx = sgn * 1.38 * S;
        const bz = L.rTier2 + 0.16 * S;
        const brazier = makeMesh(`dome_entry_brazier_${sgn > 0 ? 'l' : 'r'}`, brazierGeo, matBronze);
        brazier.position.set(bx, L.plinthH - 0.02 * S, bz);
        const orb = makeMesh(`dome_entry_orb_${sgn > 0 ? 'l' : 'r'}`, brazierOrbGeo, matCore, false);
        orb.position.set(bx, L.plinthH + 0.88 * S, bz);
        animGroup.add(brazier, orb);
    }
    brazierGeo.dispose();
    brazierOrbGeo.dispose();

    // 3. Colonnade ring (8 fluted Atlantean columns) + upper architrave ring
    const colGeo = makeLatheProfile([
        [0, 0],
        [0.28 * S, 0],
        [0.28 * S, 0.16 * S],
        [0.22 * S, 0.26 * S],
        [0.18 * S, L.colH - 0.32 * S],
        [0.26 * S, L.colH - 0.16 * S],
        [0.30 * S, L.colH],
        [0, L.colH]
    ], 12);
    const colAngles = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI * 2 / 8);
        colAngles.push(ang);
        const cx = Math.sin(ang) * L.rColRing;
        const cz = Math.cos(ang) * L.rColRing;
        const col = makeMesh(`dome_column_${i + 1}`, colGeo, matStone);
        col.position.set(cx, colBaseY, cz);
        animGroup.add(col);
    }
    colGeo.dispose();

    const ringPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        ringPts.push([Math.sin(a) * L.rColRing, architraveY + 0.08 * S, Math.cos(a) * L.rColRing]);
    }
    const architraveRing = markNamedPart(makeMesh(
        'dome_architrave_ring',
        makeTaperedTube(ringPts, 0.22 * S, 32, 8, { closed: true, profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0] }),
        matBronze
    ));
    animGroup.add(architraveRing);

    const corniceGlowPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        corniceGlowPts.push([Math.sin(a) * (L.rColRing + 0.14 * S), architraveY + 0.08 * S, Math.cos(a) * (L.rColRing + 0.14 * S)]);
    }
    const corniceGlow = makeMesh(
        'dome_architrave_glow_band',
        makeTaperedTube(corniceGlowPts, 0.045 * S, 32, 6, { closed: true }),
        matCore,
        false
    );
    animGroup.add(corniceGlow);

    // 4. Translucent Energy Dome Shell, 8 Meridian Ribs & Crown Oculus
    const domeShellGeo = new THREE.SphereGeometry(L.rDome, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.47);
    domeShellGeo.scale(1, L.domeH / L.rDome, 1);
    const domeShell = markNamedPart(makeMesh('dome_energy_shell', domeShellGeo, matGlass, false));
    domeShell.position.set(0, architraveY, 0);
    animGroup.add(domeShell);

    for (let i = 0; i < colAngles.length; i++) {
        const ang = colAngles[i];
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const ribPts = [];
        for (let s = 0; s <= 7; s++) {
            const t = s / 7;
            const phi = t * (Math.PI * 0.42);
            const rAt = (L.rDome + 0.07 * S) * Math.cos(phi);
            const yAt = architraveY + L.domeH * Math.sin(phi);
            ribPts.push([sinA * rAt, yAt, cosA * rAt]);
        }
        const rib = makeMesh(
            `dome_meridian_rib_${i + 1}`,
            makeTaperedTube(ribPts, [0.11 * S, 0.095 * S, 0.075 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }),
            matBronze
        );
        animGroup.add(rib);
    }

    const oculusY = architraveY + L.domeH * Math.sin(Math.PI * 0.42);
    const oculusRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        oculusRingPts.push([Math.sin(a) * L.rOculus, oculusY, Math.cos(a) * L.rOculus]);
    }
    const oculusRing = markNamedPart(makeMesh(
        'dome_oculus_ring',
        makeTaperedTube(oculusRingPts, 0.14 * S, 20, 8, { closed: true, profile: 'rect', normalHint: [0, 1, 0] }),
        matBronze
    ));
    animGroup.add(oculusRing);

    const finPts = [
        [0, 0],
        [0.42 * S, 0.06 * S],
        [0.24 * S, 0.86 * S],
        [0.04 * S, 1.05 * S],
        [0, 0.65 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.10 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S }));
    for (let f = 0; f < 4; f++) {
        const fang = f * Math.PI * 0.5;
        const fin = makeMesh(`dome_crown_fin_${f + 1}`, finGeo, matBronze);
        fin.position.set(Math.sin(fang) * (L.rOculus * 0.86), oculusY - 0.04 * S, Math.cos(fang) * (L.rOculus * 0.86));
        fin.rotation.y = fang + Math.PI * 0.5;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const spireGeo = makeLatheProfile([
        [0, 0],
        [0.36 * S, 0],
        [0.24 * S, 0.34 * S],
        [0.14 * S, 0.92 * S],
        [0.05 * S, 1.48 * S],
        [0, 1.62 * S]
    ], 12);
    const apexSpire = markNamedPart(makeMesh('dome_apex_spire', spireGeo, matBronze));
    apexSpire.position.set(0, domeApexY - 0.14 * S, 0);
    animGroup.add(apexSpire);

    const apexBeacon = makeMesh('dome_apex_beacon', new THREE.SphereGeometry(0.22 * S, 10, 8), matCore, false);
    apexBeacon.position.set(0, domeApexY + 1.56 * S, 0);
    animGroup.add(apexBeacon);

    // 5. Central Altar Pedestal & Spinning Crystal core_pivot
    const altarGeo = makeLatheProfile([
        [0, 0],
        [0.92 * S, 0],
        [0.82 * S, 0.28 * S],
        [0.58 * S, 0.52 * S],
        [0.70 * S, 0.88 * S],
        [0.56 * S, 1.02 * S],
        [0, 1.02 * S]
    ], 12);
    const corePedestal = markNamedPart(makeMesh('dome_core_pedestal', altarGeo, matStone));
    corePedestal.position.set(0, deckY + L.floorH - 0.03 * S, 0);
    animGroup.add(corePedestal);

    const coreCenterY = deckY + L.floorH + 2.18 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.08 * S, bobHz: 0.65 }
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.68 * S, 0)));
    crystalGeo.scale(0.82, 1.52, 0.82);
    const coreCrystal = markNamedPart(makeMesh('dome_energy_crystal', crystalGeo, matCore, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const gyroPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        gyroPts.push([Math.cos(a) * 1.08 * S, 0, Math.sin(a) * 1.08 * S]);
    }
    const gyroGeo = makeTaperedTube(gyroPts, 0.055 * S, 24, 6, { closed: true });
    const gyroRing1 = makeMesh('dome_core_gyro_1', gyroGeo, matBronze);
    gyroRing1.rotation.set(0.52, 0, 0.28);
    gyroRing1.userData.allowFloat = true;
    const gyroRing2 = makeMesh('dome_core_gyro_2', gyroGeo, matBronze);
    gyroRing2.rotation.set(-0.48, 0.6, -0.35);
    gyroRing2.userData.allowFloat = true;
    corePivot.add(gyroRing1, gyroRing2);
    gyroGeo.dispose();

    // 6. Back-3/4 Rear Conduit Manifold & Energy Pipes (-Z)
    const rearManifold = markNamedPart(makeMesh(
        'dome_rear_manifold',
        makeRecessedPanel(1.36 * S, 1.42 * S, 0.48 * S, 0.18 * S, 0.24 * S, 0.03 * S, { upAxis: '-z' }),
        matBasalt
    ));
    rearManifold.position.set(0, colBaseY + 0.72 * S, -(L.rColRing + 0.08 * S));
    animGroup.add(rearManifold);

    for (const sgn of [-1, 1]) {
        const pipePts = [
            [sgn * 0.44 * S, L.plinthH + 0.15 * S, -(L.rTier2 - 0.10 * S)],
            [sgn * 0.56 * S, colBaseY + 0.95 * S, -(L.rColRing + 0.36 * S)],
            [sgn * 0.42 * S, architraveY + 0.04 * S, -(L.rColRing + 0.02 * S)]
        ];
        const pipe = makeMesh(`dome_rear_pipe_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.085 * S, 10, 6), matBronze);
        animGroup.add(pipe);
    }

    // 7. Hero Asymmetry: Porous Sea-Rock & Coral Cluster (-X/+Z) + Sonar Relay Mast (+X/-Z)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.32 * S, 0], r: 0.48 * S },
        { op: 'add', pos: [0.34 * S, 0.22 * S, 0.18 * S], r: 0.34 * S },
        { op: 'add', pos: [-0.26 * S, 0.46 * S, -0.14 * S], r: 0.32 * S },
        { op: 'sub', pos: [0.06 * S, 0.42 * S, 0.30 * S], r: 0.18 * S }
    ], { resolution: 16, blend: 0.16, noiseAmp: 0.03, seed: 42 })));
    const rockAngle = -Math.PI * 0.28;
    const rockR = L.rPlinth - 0.52 * S;
    const coralRock = markNamedPart(makeMesh('dome_asym_sea_rock', rockGeo, matBasalt));
    coralRock.position.set(Math.sin(rockAngle) * rockR, L.plinthH - 0.12 * S, Math.cos(rockAngle) * rockR);
    animGroup.add(coralRock);
    rockGeo.dispose();

    const coralBlobGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.72, scaleY: 1.85, scaleZ: 0.72 });
    for (const [ci, dx, dy, dz, rx, rz] of [
        [1, -0.14 * S, 0.56 * S, 0.05 * S, 0.18, 0.24],
        [2, 0.12 * S, 0.48 * S, -0.08 * S, -0.16, -0.22],
        [3, 0.22 * S, 0.38 * S, 0.14 * S, 0.22, -0.15]
    ]) {
        const frond = makeMesh(`dome_coral_frond_${ci}`, coralBlobGeo, matCoral);
        frond.position.set(coralRock.position.x + dx, coralRock.position.y + dy, coralRock.position.z + dz);
        frond.rotation.set(rx, ci * 0.9, rz);
        animGroup.add(frond);
    }
    coralBlobGeo.dispose();

    const relayAng = Math.PI * 0.72;
    const relayX = Math.sin(relayAng) * (L.rTier2 + 0.22 * S);
    const relayZ = Math.cos(relayAng) * (L.rTier2 + 0.22 * S);
    const relayMast = markNamedPart(makeMesh(
        'dome_asym_sonar_mast',
        makeRoundedBox(0.32 * S, 2.85 * S, 0.32 * S, 0.05 * S, 2, 2.4, 0.68),
        matBronze
    ));
    relayMast.position.set(relayX, L.plinthH + 1.40 * S, relayZ);
    animGroup.add(relayMast);

    const relayOrb = makeMesh('dome_asym_sonar_orb', new THREE.SphereGeometry(0.19 * S, 10, 8), matCore, false);
    relayOrb.position.set(relayX, L.plinthH + 2.92 * S, relayZ);
    animGroup.add(relayOrb);

    makeStrutBetween(
        'dome_asym_sonar_brace',
        [relayX, L.plinthH + 2.18 * S, relayZ],
        [Math.sin(relayAng) * L.rColRing, architraveY + 0.04 * S, Math.cos(relayAng) * L.rColRing],
        0.065 * S,
        matBronze,
        { parent: animGroup, embed: 0.04 * S }
    );

    // 8. Structure Knob: 4 Outer Energy Pylons + Conduit Bridges
    if (L.hasOuterPylons) {
        const pylonGeo = makeLatheProfile([
            [0, 0],
            [0.34 * S, 0],
            [0.28 * S, 0.45 * S],
            [0.20 * S, L.pylonH - 0.36 * S],
            [0.28 * S, L.pylonH - 0.14 * S],
            [0.22 * S, L.pylonH],
            [0, L.pylonH]
        ], 10);
        const pylonTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.24 * S, 0)));
        pylonTipGeo.scale(0.85, 1.45, 0.85);

        const pylonAngles = [Math.PI * 0.25, -Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75];
        for (let pi = 0; pi < pylonAngles.length; pi++) {
            const pa = pylonAngles[pi];
            const px = Math.sin(pa) * L.rPylonRing;
            const pz = Math.cos(pa) * L.rPylonRing;
            const pylon = makeMesh(`dome_outer_pylon_${pi + 1}`, pylonGeo, matStone);
            pylon.position.set(px, L.plinthH - 0.04 * S, pz);
            animGroup.add(pylon);

            const tip = makeMesh(`dome_pylon_crystal_${pi + 1}`, pylonTipGeo, matCore, false);
            tip.position.set(px, L.plinthH + L.pylonH + 0.16 * S, pz);
            animGroup.add(tip);

            makeStrutBetween(
                `dome_pylon_conduit_${pi + 1}`,
                [px, L.plinthH + L.pylonH - 0.22 * S, pz],
                [Math.sin(pa) * L.rColRing, architraveY + 0.04 * S, Math.cos(pa) * L.rColRing],
                0.055 * S,
                matBronze,
                { parent: animGroup, embed: 0.04 * S }
            );
        }
        pylonGeo.dispose();
        pylonTipGeo.dispose();
    }

    // 9. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rTier2 + 0.45 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, domeApexY + 1.82 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([plinthBase, plinthTier2, floorDeck], {
        name: 'col_atlantis_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider([domeShell, architraveRing, apexSpire], {
        name: 'col_atlantis_dome',
        type: 'sphere',
        parentNode: animGroup,
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}