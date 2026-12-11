// Asset: beach_dock | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi miniature diorama
// Features: turquoise lagoon plinth, sandbank, tapered pilings, tilted planks, pergola awning, harbor lantern & compass sign

export const meta = {
    id: 'beach_dock',
    name: 'Tropical Beach Dock',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkable_pier', 'mooring_dock', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['beach', 'dock', 'pier', 'tropical', 'coastal', 'harbor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbleached_teal', options: ['sunbleached_teal', 'sunset_coral', 'driftwood_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dockLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.2, max: 6.2, step: 0.5 },
        dockWidth: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 2.8, step: 0.2 },
        hasLanternAndCanopy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunbleached Teal Pier',
            values: { colorway: 'sunbleached_teal', accentColor: '', dockLength: 5.2, dockWidth: 2.4, hasLanternAndCanopy: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Driftwood Jetty',
            values: { colorway: 'driftwood_navy', accentColor: '', dockLength: 4.2, dockWidth: 2.0, hasLanternAndCanopy: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Coral Resort Pier',
            values: { colorway: 'sunset_coral', accentColor: '', dockLength: 6.2, dockWidth: 2.8, hasLanternAndCanopy: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Harbor Lantern Pier',
            values: { colorway: 'driftwood_navy', accentColor: '#FF9E2C', dockLength: 5.7, dockWidth: 2.4, hasLanternAndCanopy: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Wide Sun Deck',
            values: { colorway: 'sunset_coral', accentColor: '#00E5FF', dockLength: 5.2, dockWidth: 2.6, hasLanternAndCanopy: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wooden_fishing_rowboat', 'tropical_palm_cluster', 'coastal_lighthouse_tower', 'beach_tiki_hut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbleached_teal', 'sunset_coral', 'driftwood_navy'], 'sunbleached_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dockLength = clamp(options.dockLength, 4.2, 6.2, 5.2);
    const dockWidth = clamp(options.dockWidth, 2.0, 2.8, 2.4);
    const hasLanternAndCanopy = options.hasLanternAndCanopy !== undefined ? Boolean(options.hasLanternAndCanopy) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, dockLength, dockWidth, hasLanternAndCanopy, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunbleached_teal: {
            wood: '#B88A5A', timber: '#7A5432', wetWood: '#523721',
            cloth: '#239BA7', trim: '#FFF5E1', accent: '#E85A4F',
            water: '#29B6C8', sand: '#E6C88B', glow: '#FF9E2C'
        },
        sunset_coral: {
            wood: '#A97848', timber: '#6B4324', wetWood: '#4A2E1A',
            cloth: '#E05A47', trim: '#FFF3DC', accent: '#F2B134',
            water: '#1FA6BC', sand: '#EAD098', glow: '#FFB84D'
        },
        driftwood_navy: {
            wood: '#9A8876', timber: '#5C4D40', wetWood: '#3D342C',
            cloth: '#2B4C7E', trim: '#F4EFE6', accent: '#D9483B',
            water: '#228CA8', sand: '#DCC18A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbleached_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pilingPairs = Math.max(3, Math.min(5, Math.round(dockLength / 1.25)));
    const plankCount = Math.max(10, Math.min(16, Math.round(dockLength / 0.40)));

    const L = strictLayout({
        S,
        plinthW: (dockWidth + 1.55) * S,
        plinthH: 0.24 * S,
        plinthD: (dockLength + 1.45) * S,
        dockW: dockWidth * S,
        dockL: dockLength * S,
        deckY: 0.96 * S,
        sandD: 1.55 * S,
        sandH: 0.56 * S,
        rPiling: 0.135 * S,
        rRope: 0.036 * S,
        pilingPairs,
        plankCount,
        hasLanternAndCanopy
    });

    const dockBackZ = -L.dockL * 0.5 + 0.18 * S;
    const dockFrontZ = L.dockL * 0.5 + 0.18 * S;
    const pilingHalfX = L.dockW * 0.44;
    const smoothVal = roleProfile.smoothness || 2.4;

    const matWater = makeMat('mat_dock_water', 'glass_clear', {
        color: pal.water, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.12
    });
    const matFoam = makeMat('mat_dock_foam', 'secondary_trim', {
        color: '#F2FBFC', roughness: 0.46, metalness: 0.02
    });
    const matSand = makeMat('mat_dock_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matRock = makeMat('mat_dock_rock', 'stone_mineral', {
        color: '#7B8086', roughness: 0.88, metalness: 0.03, weathering: 'subtle'
    });
    const matWood = makeMat('mat_dock_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_dock_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matWetWood = makeMat('mat_dock_wet_wood', 'wood_natural', {
        color: pal.wetWood, roughness: 0.56, metalness: 0.04
    });
    const matCloth = makeMat('mat_dock_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_dock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.03
    });
    const matAccent = makeMat('mat_dock_accent', 'primary_surface', {
        color: pal.accent, roughness: 0.42, metalness: 0.04
    });
    const matRope = makeMat('mat_dock_rope', 'cloth_accent', {
        color: '#D2B484', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_dock_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbleached_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
        if (matByName.mat_dock_timber) matByName.mat_dock_timber.color.set(p.timber);
        if (matByName.mat_dock_wet_wood) matByName.mat_dock_wet_wood.color.set(p.wetWood);
        if (matByName.mat_dock_cloth) matByName.mat_dock_cloth.color.set(p.cloth);
        if (matByName.mat_dock_trim) matByName.mat_dock_trim.color.set(p.trim);
        if (matByName.mat_dock_accent) matByName.mat_dock_accent.color.set(p.accent);
        if (matByName.mat_dock_water) matByName.mat_dock_water.color.set(p.water);
        if (matByName.mat_dock_sand) matByName.mat_dock_sand.color.set(p.sand);
        if (matByName.mat_dock_lantern_glow) {
            matByName.mat_dock_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_dock_lantern_glow, g, 1.55);
        }
    });

    // 1. Lagoon Water Plinth & Sandy Shore Bank
    const waterPlinth = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, smoothVal),
        matWater
    ));
    waterPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(waterPlinth);

    const sandBankW = L.plinthW - 0.16 * S;
    const sandBankZ = -L.plinthD * 0.5 + L.sandD * 0.5 + 0.08 * S;
    const sandBank = markNamedPart(makeMesh(
        'dock_sand_bank',
        makeRoundedBox(sandBankW, L.sandH, L.sandD, 0.18 * S, 2, 2.3, 0.90),
        matSand
    ));
    sandBank.position.set(0, 0.02 * S + L.sandH * 0.5, sandBankZ);
    animGroup.add(sandBank);

    for (const [fi, fx, fz, fw, fd, ry] of [
        [1, -0.35 * S, sandBankZ + L.sandD * 0.5 + 0.06 * S, L.plinthW * 0.46, 0.22 * S, 0.04],
        [2, 0.52 * S, sandBankZ + L.sandD * 0.5 + 0.16 * S, L.plinthW * 0.36, 0.18 * S, -0.05]
    ]) {
        const foam = makeMesh(`water_foam_${fi}`, makeRoundedBox(fw, 0.036 * S, fd, 0.016 * S, 1, 2.5), matFoam, false);
        foam.position.set(fx, L.plinthH + 0.014 * S, fz);
        foam.rotation.y = ry;
        animGroup.add(foam);
    }

    const rockSpecs = [
        { x: -pilingHalfX - 0.38 * S, z: sandBankZ + 0.28 * S, r: 0.28 * S, sx: 1.25, sy: 0.74, sz: 1.05, seed: 11 },
        { x: -pilingHalfX - 0.12 * S, z: sandBankZ + 0.46 * S, r: 0.18 * S, sx: 1.15, sy: 0.72, sz: 1.10, seed: 23 },
        { x: pilingHalfX + 0.36 * S, z: sandBankZ + 0.22 * S, r: 0.24 * S, sx: 1.18, sy: 0.78, sz: 1.02, seed: 37 }
    ];
    rockSpecs.forEach((rk, idx) => {
        const clampedX = Math.max(-L.plinthW * 0.5 + rk.r * 1.3, Math.min(L.plinthW * 0.5 - rk.r * 1.3, rk.x));
        const rockMesh = makeMesh(
            `coastal_rock_${idx + 1}`,
            makeSmoothBlob(rk.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed }),
            matRock
        );
        rockMesh.position.set(clampedX, L.sandH * 0.76, rk.z);
        animGroup.add(rockMesh);
    });

    // 2. Timber Pilings, Wet-Wood Collars & Structural Subframe
    const pilingZList = [];
    const pilingStartZ = dockBackZ + 0.36 * S;
    const pilingEndZ = dockFrontZ - 0.34 * S;
    for (let i = 0; i < L.pilingPairs; i++) {
        const t = L.pilingPairs > 1 ? i / (L.pilingPairs - 1) : 0.5;
        pilingZList.push(pilingStartZ + t * (pilingEndZ - pilingStartZ));
    }

    const pilingBaseY = 0.04 * S;
    const pilingTopY = L.deckY + 0.44 * S;
    const pilingH = pilingTopY - pilingBaseY;
    const pilingGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.08, 0],
        [L.rPiling * 1.06, pilingH * 0.22],
        [L.rPiling * 0.98, pilingH * 0.78],
        [L.rPiling * 0.94, pilingH - 0.04 * S],
        [L.rPiling * 0.76, pilingH],
        [0, pilingH]
    ], 12);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.18, 0],
        [L.rPiling * 1.20, 0.10 * S],
        [L.rPiling * 1.12, 0.22 * S],
        [0, 0.22 * S]
    ], 10);

    const capRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPiling * 1.04, 0],
        [L.rPiling * 1.04, 0.055 * S],
        [0, 0.055 * S]
    ], 10));

    for (let i = 0; i < pilingZList.length; i++) {
        const pz = pilingZList[i];
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const piling = makeMesh(`dock_piling_${sideTag}_${i + 1}`, pilingGeo, matTimber);
            piling.position.set(sx * pilingHalfX, pilingBaseY, pz);
            piling.rotation.set((rand() - 0.5) * 0.03, rand() * Math.PI, (rand() - 0.5) * 0.03);
            animGroup.add(piling);

            const collar = makeMesh(`piling_wet_collar_${sideTag}_${i + 1}`, collarGeo, matWetWood);
            collar.position.set(sx * pilingHalfX, L.plinthH - 0.06 * S, pz);
            animGroup.add(collar);

            const capBand = makeMesh(`piling_band_${sideTag}_${i + 1}`, capRingGeo, matIron);
            capBand.position.set(sx * pilingHalfX, pilingTopY - 0.11 * S, pz);
            animGroup.add(capBand);
        }

        const crossBeam = makeMesh(
            `dock_cross_beam_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.dockW - 0.08 * S, 0.13 * S, 0.14 * S, 0.025 * S, 1, 2.5)),
            matTimber
        );
        crossBeam.position.set(0, L.deckY - 0.26 * S, pz);
        animGroup.add(crossBeam);
    }
    pilingGeo.dispose();
    collarGeo.dispose();
    capRingGeo.dispose();

    // Longitudinal stringers (offset above cross-beams to avoid coplanar overlap)
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.dockL - 0.08 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        const strMesh = makeMesh(`dock_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matTimber);
        strMesh.position.set(sx * (pilingHalfX - 0.14 * S), L.deckY - 0.14 * S, (dockBackZ + dockFrontZ) * 0.5);
        animGroup.add(strMesh);
    }
    stringerGeo.dispose();

    // Diagonal seaward X-brace between last piling pair
    const frontPZ = pilingZList[pilingZList.length - 1];
    makeStrutBetween('seaward_brace_a', [-pilingHalfX, L.plinthH + 0.10 * S, frontPZ], [pilingHalfX, L.deckY - 0.24 * S, frontPZ], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('seaward_brace_b', [pilingHalfX, L.plinthH + 0.10 * S, frontPZ], [-pilingHalfX, L.deckY - 0.24 * S, frontPZ], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

    // 3. Individual Chunky Vinyl Deck Planks with Subtle Micro-Tilt
    const plankPitch = L.dockL / L.plankCount;
    const plankD = plankPitch * 0.84;
    const plankH = 0.085 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, plankH, plankD, 0.024 * S, 1, 2.45));
    for (let i = 0; i < L.plankCount; i++) {
        const pz = dockBackZ + (i + 0.5) * plankPitch;
        const plankMat = (i % 4 === 1) ? matTimber : matWood;
        const plank = makeMesh(`dock_plank_${i + 1}`, plankGeo, plankMat);
        plank.position.set((rand() - 0.5) * 0.03 * S, L.deckY - plankH * 0.42 + (rand() - 0.5) * 0.01 * S, pz);
        plank.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.028);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Shoreline Entry Steps (-Z rear transition from sandbank to deck)
    for (let st = 0; st < 2; st++) {
        const stepW = L.dockW * (0.86 + st * 0.06);
        const stepH = 0.14 * S;
        const stepD = 0.34 * S;
        const stepY = L.deckY - (st + 1) * 0.18 * S;
        const stepZ = dockBackZ - 0.20 * S - st * 0.30 * S;
        const step = makeMesh(`dock_shore_step_${st + 1}`, makeRoundedBox(stepW, stepH, stepD, 0.025 * S, 1, 2.5), matWood);
        step.position.set(0, stepY, stepZ);
        animGroup.add(step);
    }

    // 4. Draped Hemp Guardrail Ropes (Left Side & Rear-Right)
    for (let i = 0; i < pilingZList.length - 1; i++) {
        const zA = pilingZList[i];
        const zB = pilingZList[i + 1];
        const zMid = (zA + zB) * 0.5;
        const ropeY = pilingTopY - 0.16 * S;
        const sagY = ropeY - 0.16 * S;

        const leftRopePts = [
            [pilingHalfX, ropeY, zA],
            [pilingHalfX, (ropeY + sagY) * 0.5, zA + (zB - zA) * 0.25],
            [pilingHalfX, sagY, zMid],
            [pilingHalfX, (ropeY + sagY) * 0.5, zA + (zB - zA) * 0.75],
            [pilingHalfX, ropeY, zB]
        ];
        animGroup.add(makeMesh(`dock_rope_l_${i + 1}`, makeTaperedTube(leftRopePts, L.rRope, 10, 6), matRope));

        if (i < pilingZList.length - 2) {
            const rightRopePts = leftRopePts.map(([x, y, z]) => [-x, y, z]);
            animGroup.add(makeMesh(`dock_rope_r_${i + 1}`, makeTaperedTube(rightRopePts, L.rRope, 10, 6), matRope));
        }
    }

    // Coiled mooring rope wrapped around front-right bollard
    const bollardCoilPts = [];
    const rCoil = L.rPiling + 0.028 * S;
    for (let k = 0; k <= 28; k++) {
        const t = k / 28;
        const ang = t * Math.PI * 5.5;
        bollardCoilPts.push([
            -pilingHalfX + Math.cos(ang) * rCoil,
            L.deckY + 0.05 * S + t * 0.24 * S,
            frontPZ + Math.sin(ang) * rCoil
        ]);
    }
    animGroup.add(makeMesh('bollard_rope_coil', makeTaperedTube(bollardCoilPts, 0.024 * S, 24, 6), matRope));

    // Brass Mooring Cleats (2x)
    const cleatBaseGeo = makeRoundedBox(0.11 * S, 0.04 * S, 0.24 * S, 0.012 * S, 1, 2.6);
    const cleatHornGeo = makeRoundedBox(0.06 * S, 0.045 * S, 0.34 * S, 0.015 * S, 1, 2.5);
    for (const [ci, cx, cz] of [
        [1, -pilingHalfX + 0.06 * S, dockFrontZ - 0.85 * S],
        [2, pilingHalfX - 0.06 * S, dockBackZ + 0.92 * S]
    ]) {
        const cBase = makeMesh(`mooring_cleat_base_${ci}`, cleatBaseGeo, matBrass);
        cBase.position.set(cx, L.deckY + 0.015 * S, cz);
        const cHorn = makeMesh(`mooring_cleat_horn_${ci}`, cleatHornGeo, matBrass);
        cHorn.position.set(cx, L.deckY + 0.065 * S, cz);
        animGroup.add(cBase, cHorn);
    }
    cleatBaseGeo.dispose();
    cleatHornGeo.dispose();

    // 5. Storytelling Deck Props (Cargo Crate, Barrel & Water Boarding Ladder)
    const crateX = -pilingHalfX + 0.38 * S;
    const crateZ = dockBackZ + 0.88 * S;
    const crateMesh = markNamedPart(makeMesh(
        'dock_cargo_crate',
        makeRecessedPanel(0.56 * S, 0.50 * S, 0.56 * S, 0.07 * S, 0.04 * S, 0.02 * S),
        matWood
    ));
    crateMesh.position.set(crateX, L.deckY + 0.24 * S, crateZ);
    crateMesh.rotation.y = 0.22;
    animGroup.add(crateMesh);

    const barrelH = 0.62 * S;
    const rBarrel = 0.22 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [rBarrel * 0.86, 0],
        [rBarrel, barrelH * 0.32],
        [rBarrel * 1.03, barrelH * 0.50],
        [rBarrel, barrelH * 0.68],
        [rBarrel * 0.86, barrelH],
        [0, barrelH]
    ], 12);
    const barrelX = -pilingHalfX + 0.42 * S;
    const barrelZ = dockBackZ + 1.54 * S;
    const barrelMesh = markNamedPart(makeMesh('dock_bait_barrel', barrelGeo, matTimber));
    barrelMesh.position.set(barrelX, L.deckY - 0.01 * S, barrelZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    for (const hFrac of [0.22, 0.78]) {
        const hoopGeo = makeLatheProfile([
            [0, 0],
            [rBarrel * 1.05, 0],
            [rBarrel * 1.05, 0.045 * S],
            [0, 0.045 * S]
        ], 12);
        const hoop = makeMesh(`barrel_hoop_${hFrac > 0.5 ? 'top' : 'bot'}`, hoopGeo, matIron);
        hoop.position.set(barrelX, L.deckY + barrelH * hFrac, barrelZ);
        animGroup.add(hoop);
        hoopGeo.dispose();
    }

    // Seaward Boarding Ladder on Right Edge (-X) descending into water plinth
    const ladderX = -L.dockW * 0.5 - 0.06 * S;
    const ladderZ1 = dockFrontZ - 1.38 * S;
    const ladderZ2 = dockFrontZ - 0.86 * S;
    const ladderBotY = L.plinthH - 0.04 * S;
    const ladderTopY = L.deckY + 0.26 * S;
    makeStrutBetween('ladder_rail_b', [ladderX, ladderBotY, ladderZ1], [ladderX, ladderTopY, ladderZ1], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ladder_rail_f', [ladderX, ladderBotY, ladderZ2], [ladderX, ladderTopY, ladderZ2], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ladder_anchor_b', [ladderX, L.deckY - 0.06 * S, ladderZ1], [-pilingHalfX, L.deckY - 0.06 * S, ladderZ1], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('ladder_anchor_f', [ladderX, L.deckY - 0.06 * S, ladderZ2], [-pilingHalfX, L.deckY - 0.06 * S, ladderZ2], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    for (let rg = 0; rg < 3; rg++) {
        const ry = L.plinthH + 0.16 * S + rg * 0.26 * S;
        makeStrutBetween(`ladder_rung_${rg + 1}`, [ladderX, ry, ladderZ1], [ladderX, ry, ladderZ2], 0.024 * S, matWood, { parent: animGroup, embed: 0.02 * S });
    }

    // 6. Structure Knob: Coastal Shade Pergola, Harbor Lantern, Life Ring & Compass Sign
    let roofMountY = pilingTopY + 0.04 * S;
    let roofMountPos = [pilingHalfX, roofMountY, frontPZ];

    if (L.hasLanternAndCanopy) {
        const postZRear = pilingZList[Math.max(0, pilingZList.length - 2)];
        const postZFront = frontPZ;
        const postX = pilingHalfX;
        const postTopY = L.deckY + 2.38 * S;
        const tallPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, postTopY - (L.deckY - 0.10 * S), 0.18 * S, 0.035 * S, 1, 2.5));

        for (const [pi, pz] of [[1, postZRear], [2, postZFront]]) {
            const tp = markNamedPart(makeMesh(`canopy_tall_post_${pi}`, tallPostGeo, matTimber));
            tp.position.set(postX, (L.deckY - 0.10 * S + postTopY) * 0.5, pz);
            animGroup.add(tp);
        }
        tallPostGeo.dispose();

        // Cantilevered shade roof beam & knee braces
        const canopySpanZ = (postZFront - postZRear) + 0.72 * S;
        const canopyMidZ = (postZRear + postZFront) * 0.5;
        const canopyW = L.dockW * 0.72;
        const canopyCenterX = postX - canopyW * 0.34;
        const roofBaseY = postTopY - 0.10 * S;

        const beamMesh = makeMesh('canopy_header_beam', makeRoundedBox(0.16 * S, 0.16 * S, canopySpanZ - 0.16 * S, 0.03 * S, 1, 2.5), matTimber);
        beamMesh.position.set(postX, roofBaseY - 0.04 * S, canopyMidZ);
        animGroup.add(beamMesh);

        for (const [bi, pz] of [[1, postZRear], [2, postZFront]]) {
            makeStrutBetween(`canopy_cantilever_${bi}`, [postX + 0.18 * S, roofBaseY, pz], [canopyCenterX - canopyW * 0.44, roofBaseY + 0.12 * S, pz], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`canopy_knee_brace_${bi}`, [postX, roofBaseY - 0.52 * S, pz], [postX - 0.56 * S, roofBaseY + 0.04 * S, pz], 0.04 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }

        // Flared coastal awning roof
        const awningMesh = markNamedPart(makeMesh(
            'dock_shade_awning',
            makeFlaredRoof(canopyW, 0.48 * S, canopySpanZ, 0.11 * S, 0.06 * S, { ridgeAxis: 'x' }),
            matCloth
        ));
        awningMesh.position.set(canopyCenterX, roofBaseY + 0.02 * S, canopyMidZ);
        animGroup.add(awningMesh);

        const awningRidge = makeMesh('awning_ridge_trim', makeRoundedBox(canopyW + 0.08 * S, 0.12 * S, 0.14 * S, 0.03 * S, 1, 2.5), matTrim);
        awningRidge.position.set(canopyCenterX, roofBaseY + 0.52 * S, canopyMidZ);
        animGroup.add(awningRidge);

        // Awning stripe trim slats (stepped proud of roof slope by 0.015*S)
        for (const dz of [-canopySpanZ * 0.28, canopySpanZ * 0.28]) {
            const stripe = makeMesh(`awning_valance_${dz > 0 ? 'f' : 'b'}`, makeRoundedBox(canopyW - 0.06 * S, 0.14 * S, 0.05 * S, 0.015 * S, 1, 2.5), matTrim);
            stripe.position.set(canopyCenterX, roofBaseY - 0.04 * S, canopyMidZ + dz * 1.62);
            animGroup.add(stripe);
        }

        // Hanging Harbor Lantern on front-left post
        const lanternX = postX - 0.12 * S;
        const lanternZ = postZFront + 0.46 * S;
        const bracketY = postTopY - 0.34 * S;
        makeStrutBetween('lantern_arm_top', [postX, bracketY, postZFront], [lanternX, bracketY, lanternZ + 0.08 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_arm_brace', [postX, bracketY - 0.34 * S, postZFront], [lanternX, bracketY, lanternZ - 0.08 * S], 0.02 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain', [lanternX, bracketY, lanternZ], [lanternX, bracketY - 0.20 * S, lanternZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanternCenterY = bracketY - 0.38 * S;
        const lanternCap = makeMesh('harbor_lantern_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.11 * S, 0.09 * S], [0.04 * S, 0.13 * S], [0, 0.13 * S]
        ], 8), matIron);
        lanternCap.position.set(lanternX, lanternCenterY + 0.11 * S, lanternZ);

        const lanternBase = makeMesh('harbor_lantern_base', makeLatheProfile([
            [0, 0], [0.06 * S, 0], [0.14 * S, 0.07 * S], [0, 0.07 * S]
        ], 8), matIron);
        lanternBase.position.set(lanternX, lanternCenterY - 0.17 * S, lanternZ);

        const lanternCore = markNamedPart(makeMesh('beacon_core', makeLatheProfile([
            [0, 0], [0.085 * S, 0.01 * S], [0.105 * S, 0.10 * S], [0.085 * S, 0.20 * S], [0, 0.21 * S]
        ], 10), matGlow, false));
        lanternCore.position.set(lanternX, lanternCenterY - 0.10 * S, lanternZ);
        animGroup.add(lanternCap, lanternBase, lanternCore);

        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
            const bx = lanternX + Math.cos(ang) * 0.115 * S;
            const bz = lanternZ + Math.sin(ang) * 0.115 * S;
            makeStrutBetween(`lantern_cage_bar_${b + 1}`, [bx, lanternCenterY - 0.11 * S, bz], [bx, lanternCenterY + 0.12 * S, bz], 0.011 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }

        // Life Preserver Ring mounted on front-left tall post (outer +X face)
        const rRing = 0.24 * S;
        const ringPts = [];
        for (let k = 0; k < 20; k++) {
            const ang = (k / 20) * Math.PI * 2;
            ringPts.push([0, Math.cos(ang) * rRing, Math.sin(ang) * rRing]);
        }
        const lifeRing = markNamedPart(makeMesh('dock_life_preserver', makeTaperedTube(ringPts, 0.068 * S, 20, 8, { closed: true }), matAccent));
        lifeRing.position.set(postX + 0.12 * S, L.deckY + 1.24 * S, postZFront);
        animGroup.add(lifeRing);

        for (let s = 0; s < 4; s++) {
            const ang = s * Math.PI * 0.5;
            const band = makeMesh(`life_ring_band_${s + 1}`, makeRoundedBox(0.15 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTrim);
            band.position.set(postX + 0.12 * S, L.deckY + 1.24 * S + Math.cos(ang) * rRing, postZFront + Math.sin(ang) * rRing);
            animGroup.add(band);
        }

        // Hanging Maritime Compass Signboard on rear canopy post
        const signX = postX - 0.52 * S;
        const signY = roofBaseY - 0.42 * S;
        const signBoard = markNamedPart(makeMesh('dock_compass_sign', makeRoundedBox(0.58 * S, 0.50 * S, 0.09 * S, 0.02 * S, 2, 2.5), matWood));
        signBoard.position.set(signX, signY, postZRear);
        animGroup.add(signBoard);
        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, roofBaseY + 0.04 * S, postZRear], [signX + dx, signY + 0.24 * S, postZRear], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const compassDecalMat = makeCanvasDecal('mat_dock_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: pal.cloth, primaryColor: pal.trim, accentColor: '#E6B84C'
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14 });
        mountSurfaceDecal('dock_sign_compass_front', signBoard, compassDecalMat, [0.44 * S, 0.44 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
        mountSurfaceDecal('dock_sign_compass_back', signBoard, compassDecalMat, [0.44 * S, 0.44 * S], {
            face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
        });

        roofMountY = roofBaseY + 0.60 * S;
        roofMountPos = [canopyCenterX, roofMountY, canopyMidZ];
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, dockFrontZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, roofMountPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('dock_prop_slot', animGroup, [0.15 * S, L.deckY, 0.25 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(waterPlinth, { name: 'col_dock_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_dock_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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