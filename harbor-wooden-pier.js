// Asset: harbor_wooden_pier | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Diorama harbor pier with stone seawall, pilings, planked deck, rope rail, and lantern/cargo.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'harbor_wooden_pier',
    name: 'Harbor Wooden Pier',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['pier', 'dock', 'harbor', 'maritime', 'wooden', 'pirate_cove', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'driftwood_salt', 'tarred_mahogany'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pierLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.4 },
        hasLanternAndCargo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Harbor Pier', values: { colorway: 'weathered_oak', accentColor: '', pierLength: 5.2, hasLanternAndCargo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fishing Jetty', values: { colorway: 'driftwood_salt', accentColor: '', pierLength: 4.0, hasLanternAndCargo: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Trading Wharf', values: { colorway: 'tarred_mahogany', accentColor: '', pierLength: 6.4, hasLanternAndCargo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Dock', values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', pierLength: 5.6, hasLanternAndCargo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Saltwater Pier', values: { colorway: 'driftwood_salt', accentColor: '#00E5FF', pierLength: 5.2, hasLanternAndCargo: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_rowboat', 'harbor_cargo_crates', 'harbor_lighthouse_beacon', 'coastal_tavern_dockhouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'driftwood_salt', 'tarred_mahogany'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pierLength = clamp(options.pierLength, 4.0, 6.4, 5.2);
    const hasLanternAndCargo = options.hasLanternAndCargo !== undefined ? Boolean(options.hasLanternAndCargo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pierLength, hasLanternAndCargo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_oak: { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E', water: '#2A8FA8', rope: '#C9AD7F', buoy: '#C93B4B', glow: '#FF9E2C' },
        driftwood_salt: { wood: '#A99B87', woodDark: '#73685B', stone: '#868C94', water: '#35A3B8', rope: '#D8C5A0', buoy: '#2F6FD6', glow: '#FFBE42' },
        tarred_mahogany: { wood: '#7D4B2D', woodDark: '#4D2D1B', stone: '#666E7A', water: '#1F6F8A', rope: '#B89A68', buoy: '#D95338', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seawallDVal = 1.15;
    const pierWVal = 2.45;
    const totalDVal = pierLength + seawallDVal;
    const deckYVal = 1.12;
    const plankHVal = 0.11;
    const seawallHVal = 1.18;
    const plinthWVal = pierWVal + 1.35;
    const plinthDVal = totalDVal + 0.85;
    const seawallZVal = -(totalDVal * 0.5) + seawallDVal * 0.5;
    const pierStartZVal = seawallZVal + seawallDVal * 0.5 - 0.08;
    const pierEndZVal = pierStartZVal + pierLength;

    const L = strictLayout({
        S,
        plinthW: plinthWVal * S,
        plinthD: plinthDVal * S,
        seabedH: 0.16 * S,
        waterH: 0.34 * S,
        seawallW: (pierWVal + 0.92) * S,
        seawallH: seawallHVal * S,
        seawallD: seawallDVal * S,
        seawallZ: seawallZVal * S,
        seawallTopY: (0.16 + seawallHVal) * S,
        pierW: pierWVal * S,
        pierL: pierLength * S,
        pierStartZ: pierStartZVal * S,
        pierEndZ: pierEndZVal * S,
        deckY: deckYVal * S,
        plankH: plankHVal * S,
        deckTopY: (deckYVal + plankHVal) * S,
        rPiling: 0.125 * S,
        rRope: 0.032 * S,
        rBarrel: 0.24 * S,
        rBuoy: 0.23 * S,
        rLantern: 0.13 * S,
        hasLanternAndCargo: hasLanternAndCargo ? 1 : 0
    });

    const matWood = makeMat('mat_pier_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle' });
    const matStone = makeMat('mat_pier_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matSeabed = makeMat('mat_pier_seabed', 'stone_mineral', { color: '#58626E', roughness: 0.90, metalness: 0.02 });
    const matWater = makeMat('mat_pier_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.18, hdrClearcoat: 0.65 });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matBuoy = makeMat('mat_pier_buoy', 'cloth_accent', { color: pal.buoy, roughness: 0.52, metalness: 0.04 });
    const matCream = makeMat('mat_pier_cream', 'secondary_trim', { color: '#FFF6E5', roughness: 0.54, metalness: 0.04 });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_pier_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_pier_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_wood) matByName.mat_pier_wood.color.set(p.wood);
        if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pier_stone) matByName.mat_pier_stone.color.set(p.stone);
        if (matByName.mat_pier_water) matByName.mat_pier_water.color.set(p.water);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_buoy) matByName.mat_pier_buoy.color.set(p.buoy);
        if (matByName.mat_pier_lantern_glow) {
            matByName.mat_pier_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pier_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_pier_lantern_glow, g, 1.55);
        }
    });

    // 1. Diorama Seabed & Water Plinth
    const seabed = markNamedPart(makeMesh('pier_seabed_plinth', makeRoundedBox(L.plinthW, L.seabedH, L.plinthD, 0.08 * S, 2, 2.4), matSeabed));
    seabed.position.set(0, L.seabedH * 0.5, 0);
    animGroup.add(seabed);

    const waterSlab = markNamedPart(makeMesh('pier_water_surface', makeRoundedBox(L.plinthW - 0.16 * S, L.waterH, L.plinthD - 0.16 * S, 0.06 * S, 2, 2.5), matWater));
    waterSlab.position.set(0, L.seabedH - 0.02 * S + L.waterH * 0.5, 0);
    animGroup.add(waterSlab);

    // 2. Rear Stone Seawall Quay
    const seawallBaseY = L.seabedH - 0.02 * S;
    const seawall = markNamedPart(makeMesh('pier_stone_seawall', makeRoundedBox(L.seawallW, L.seawallH, L.seawallD, 0.06 * S, 2, 2.45, 0.94), matStone));
    seawall.position.set(0, seawallBaseY + L.seawallH * 0.5, L.seawallZ);
    animGroup.add(seawall);

    const coping = markNamedPart(makeMesh('pier_seawall_coping', bakeConvexEdgeHighlight(makeRoundedBox(L.seawallW + 0.14 * S, 0.16 * S, L.seawallD + 0.14 * S, 0.04 * S, 2, 2.5)), matStone));
    coping.position.set(0, seawallBaseY + L.seawallH - 0.04 * S, L.seawallZ);
    animGroup.add(coping);

    const rearRelief = makeMesh('pier_seawall_back_relief', makeRecessedPanel(1.35 * S, 0.62 * S, 0.16 * S, 0.10 * S, 0.08 * S, 0.02 * S), matSeabed);
    rearRelief.position.set(0, seawallBaseY + 0.56 * S, L.seawallZ - L.seawallD * 0.5 - 0.01 * S);
    rearRelief.rotation.y = Math.PI;
    animGroup.add(rearRelief);

    const rockGeoA = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.78, scaleZ: 1.15, seed: 11 });
    const rockGeoB = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.25, seed: 23 });
    const rockL = makeMesh('pier_coastal_rock_l', rockGeoA, matSeabed);
    rockL.position.set(L.seawallW * 0.44, L.seabedH + L.waterH * 0.68, L.seawallZ + L.seawallD * 0.48);
    const rockR = makeMesh('pier_coastal_rock_r', rockGeoB, matSeabed);
    rockR.position.set(-L.seawallW * 0.44, L.seabedH + L.waterH * 0.66, L.seawallZ + L.seawallD * 0.44);
    animGroup.add(rockL, rockR);
    rockGeoA.dispose(); rockGeoB.dispose();

    const tuftGeo = makeSmoothBlob(0.20 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.1, seed: 37 });
    for (const [ti, tx, tz] of [
        [1, L.seawallW * 0.36, L.seawallZ - L.seawallD * 0.24],
        [2, -L.seawallW * 0.38, L.seawallZ - L.seawallD * 0.18]
    ]) {
        const tuft = makeMesh(`pier_grass_tuft_${ti}`, tuftGeo, matGrass);
        tuft.position.set(tx, seawallBaseY + L.seawallH + 0.08 * S, tz);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 3. Timber Pilings, Iron Bands, Stringers & Cross-Braces
    const bayCount = Math.max(3, Math.round(pierLength / 1.45));
    const pilingX = L.pierW * 0.44;
    const pilingZList = [];
    for (let i = 0; i < bayCount; i++) {
        const t = bayCount > 1 ? i / (bayCount - 1) : 0.5;
        pilingZList.push(L.pierStartZ + 0.38 * S + t * (L.pierL - 0.66 * S));
    }

    const tallPilingH = L.deckTopY + 0.54 * S;
    const shortPilingH = L.deckY + 0.04 * S;
    const makePilingGeo = (h) => makeLatheProfile([
        [0, 0], [L.rPiling * 1.12, 0], [L.rPiling * 1.06, h * 0.35],
        [L.rPiling * 0.96, h - 0.06 * S], [L.rPiling * 0.78, h], [0, h]
    ], 12);
    const tallPilingGeo = makePilingGeo(tallPilingH);
    const shortPilingGeo = makePilingGeo(shortPilingH);
    const bandGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rPiling * 1.04, -0.045 * S], [L.rPiling * 1.08, 0],
        [L.rPiling * 1.04, 0.045 * S], [0, 0.045 * S]
    ], 12);

    const railPostAnchors = [];
    for (let i = 0; i < pilingZList.length; i++) {
        const pz = pilingZList[i];
        const isFront = i === pilingZList.length - 1;
        for (const sx of [-1, 1]) {
            const isTall = sx > 0 || isFront || i === 0;
            const px = sx * pilingX;
            const pMesh = markNamedPart(makeMesh(`pier_piling_${sx > 0 ? 'l' : 'r'}_${i + 1}`, isTall ? tallPilingGeo : shortPilingGeo, matWoodDark));
            pMesh.position.set(px, 0.04 * S, pz);
            pMesh.rotation.set((rand() - 0.5) * 0.04, rand() * Math.PI, (rand() - 0.5) * 0.04);
            animGroup.add(pMesh);

            if (isTall) {
                const band = makeMesh(`pier_piling_band_${sx > 0 ? 'l' : 'r'}_${i + 1}`, bandGeo, matIron);
                band.position.set(px, L.deckTopY + 0.38 * S, pz);
                animGroup.add(band);
                if (sx > 0) railPostAnchors.push([px, L.deckTopY + 0.42 * S, pz]);
            }
        }
        makeStrutBetween(`pier_crossbeam_${i + 1}`, [-pilingX - 0.06 * S, L.deckY - 0.14 * S, pz], [pilingX + 0.06 * S, L.deckY - 0.14 * S, pz], 0.075 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        if (i % 2 === 0 || isFront) {
            makeStrutBetween(`pier_xbrace_a_${i + 1}`, [-pilingX, L.seabedH + L.waterH - 0.06 * S, pz], [pilingX, L.deckY - 0.18 * S, pz], 0.048 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
            makeStrutBetween(`pier_xbrace_b_${i + 1}`, [pilingX, L.seabedH + L.waterH - 0.06 * S, pz], [-pilingX, L.deckY - 0.18 * S, pz], 0.048 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
        }
    }
    tallPilingGeo.dispose(); shortPilingGeo.dispose(); bandGeo.dispose();

    const stringerGeo = makeRoundedBox(0.16 * S, 0.18 * S, L.pierL - 0.04 * S, 0.025 * S, 1, 2.5);
    const pierMidZ = (L.pierStartZ + L.pierEndZ) * 0.5;
    for (const sx of [-1, 1]) {
        const st = makeMesh(`pier_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matWoodDark);
        st.position.set(sx * (L.pierW * 0.34), L.deckY - 0.06 * S, pierMidZ);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    // 4. Chunky Stylized Deck Planks & Iron Bolts
    const plankCount = Math.max(9, Math.round(pierLength / 0.42));
    const plankPitch = (L.pierL - 0.12 * S) / plankCount;
    const plankD = plankPitch * 0.84;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.plankH, plankD, 0.024 * S, 2, 2.45));
    const boltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 6);

    for (let i = 0; i < plankCount; i++) {
        const pz = L.pierStartZ + 0.06 * S + (i + 0.5) * plankPitch;
        const yJitter = (i % 2 === 0 ? 0.005 : -0.004) * S;
        const plank = makeMesh(`pier_plank_${i + 1}`, plankGeo, i % 3 === 0 ? matWoodDark : matWood);
        plank.position.set((rand() - 0.5) * 0.04 * S, L.deckY + L.plankH * 0.5 + yJitter, pz);
        plank.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.018, (rand() - 0.5) * 0.022);
        animGroup.add(plank);
        if (i % 2 === 0) {
            for (const sx of [-1, 1]) {
                const bolt = makeMesh(`pier_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matIron, false);
                bolt.position.set(sx * (L.pierW * 0.34), L.deckTopY + yJitter - 0.004 * S, pz);
                animGroup.add(bolt);
            }
        }
    }
    plankGeo.dispose(); boltGeo.dispose();

    const stepPlank = makeMesh('pier_shore_step', makeRoundedBox(L.pierW * 0.88, 0.12 * S, 0.38 * S, 0.025 * S, 2, 2.45), matWood);
    stepPlank.position.set(0, L.deckTopY + 0.04 * S, L.pierStartZ + 0.06 * S);
    animGroup.add(stepPlank);

    // 5. Left Rope Railing (+X) & Right Mooring Cleats / Ladder (-X)
    for (let i = 0; i < railPostAnchors.length - 1; i++) {
        const a = railPostAnchors[i];
        const b = railPostAnchors[i + 1];
        const midZ = (a[2] + b[2]) * 0.5;
        const pts = [
            [a[0], a[1], a[2]],
            [a[0], a[1] - 0.11 * S, a[2] + (midZ - a[2]) * 0.5],
            [a[0], a[1] - 0.16 * S, midZ],
            [b[0], b[1] - 0.11 * S, b[2] - (b[2] - midZ) * 0.5],
            [b[0], b[1], b[2]]
        ];
        const rope = makeMesh(`pier_rail_rope_${i + 1}`, makeTaperedTube(pts, L.rRope, 14, 8), matRope);
        animGroup.add(rope);
    }

    const cleatBaseGeo = makeRoundedBox(0.14 * S, 0.06 * S, 0.28 * S, 0.015 * S, 1, 2.5);
    const cleatHornGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.38 * S, 0.016 * S, 1, 2.5);
    for (const [ci, cz] of [[1, L.pierStartZ + L.pierL * 0.34], [2, L.pierStartZ + L.pierL * 0.72]]) {
        const cb = makeMesh(`pier_cleat_base_${ci}`, cleatBaseGeo, matIron);
        cb.position.set(-L.pierW * 0.42, L.deckTopY + 0.02 * S, cz);
        const ch = makeMesh(`pier_cleat_horn_${ci}`, cleatHornGeo, matIron);
        ch.position.set(-L.pierW * 0.42, L.deckTopY + 0.095 * S, cz);
        animGroup.add(cb, ch);
    }
    cleatBaseGeo.dispose(); cleatHornGeo.dispose();

    // Coiled mooring rope on front-right bollard
    const frontZ = pilingZList[pilingZList.length - 1];
    const coilPts = [];
    for (let k = 0; k <= 24; k++) {
        const ang = (k / 24) * Math.PI * 6;
        const rc = L.rPiling + L.rRope * 0.85;
        coilPts.push([-pilingX + Math.cos(ang) * rc, L.deckTopY + 0.06 * S + (k / 24) * 0.18 * S, frontZ + Math.sin(ang) * rc]);
    }
    const mooringCoil = markNamedPart(makeMesh('pier_mooring_coil', makeTaperedTube(coilPts, L.rRope * 0.88, 28, 7), matRope));
    animGroup.add(mooringCoil);

    // Timber boat ladder on right (-X) mooring edge
    const ladderX = -L.pierW * 0.5 - 0.04 * S;
    const ladderZ0 = L.pierStartZ + L.pierL * 0.50;
    const ladderZ1 = ladderZ0 + 0.44 * S;
    makeStrutBetween('pier_ladder_rail_a', [ladderX, L.seabedH + 0.06 * S, ladderZ0], [ladderX, L.deckTopY + 0.10 * S, ladderZ0], 0.032 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    makeStrutBetween('pier_ladder_rail_b', [ladderX, L.seabedH + 0.06 * S, ladderZ1], [ladderX, L.deckTopY + 0.10 * S, ladderZ1], 0.032 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    for (let r = 0; r < 3; r++) {
        const ry = L.seabedH + L.waterH + 0.06 * S + r * 0.24 * S;
        makeStrutBetween(`pier_ladder_rung_${r + 1}`, [ladderX, ry, ladderZ0], [ladderX, ry, ladderZ1], 0.024 * S, matWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    }

    // 6. Hero Asymmetric Focal Accents: Harbor Lantern Post, Compass Signboard & Maritime Cargo
    if (hasLanternAndCargo) {
        const postX = pilingX;
        const postZ = frontZ;
        const postBaseY = L.deckTopY + 0.34 * S;
        const postH = 1.95 * S;
        const postTopY = postBaseY + postH;

        const lanternPost = markNamedPart(makeMesh('pier_lantern_post', makeRoundedBox(0.18 * S, postH, 0.18 * S, 0.035 * S, 2, 2.5, 0.88), matWoodDark));
        lanternPost.position.set(postX, postBaseY + postH * 0.5, postZ);
        animGroup.add(lanternPost);

        const armEndX = postX - 0.78 * S;
        const armY = postTopY - 0.14 * S;
        makeStrutBetween('pier_lantern_arm', [postX + 0.06 * S, armY, postZ], [armEndX, armY, postZ], 0.042 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween('pier_lantern_brace', [postX, armY - 0.44 * S, postZ], [postX - 0.44 * S, armY, postZ], 0.036 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });

        const lanY = armY - 0.28 * S;
        makeStrutBetween('pier_lantern_hook', [armEndX, armY, postZ], [armEndX, lanY + 0.18 * S, postZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });

        const lanCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.28, 0], [L.rLantern * 0.92, 0.08 * S],
            [L.rLantern * 0.32, 0.16 * S], [0, 0.18 * S]
        ], 10);
        const lanCap = markNamedPart(makeMesh('pier_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(armEndX, lanY + 0.08 * S, postZ);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.06 * S], [L.rLantern * 0.72, -0.06 * S], [L.rLantern * 1.12, 0], [0, 0]
        ], 10);
        const lanBase = makeMesh('pier_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(armEndX, lanY - 0.10 * S, postZ);

        const lanCoreGeo = makeLatheProfile([
            [0, -0.10 * S], [L.rLantern * 0.78, -0.10 * S], [L.rLantern * 0.88, 0.08 * S], [0, 0.08 * S]
        ], 10);
        const lanCore = markNamedPart(makeMesh('pier_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(armEndX, lanY, postZ);
        animGroup.add(lanCap, lanBase, lanCore);
        lanCapGeo.dispose(); lanBaseGeo.dispose(); lanCoreGeo.dispose();

        // Twin-chain hanging signboard with 512px Maritime Compass Decal
        const signX = postX - 0.34 * S;
        const signY = armY - 0.52 * S;
        const signBoard = markNamedPart(makeMesh('pier_harbor_signboard', makeRoundedBox(0.56 * S, 0.44 * S, 0.08 * S, 0.02 * S, 2, 2.5), matWood));
        signBoard.position.set(signX, signY, postZ);
        animGroup.add(signBoard);
        for (const dx of [-0.17 * S, 0.17 * S]) {
            makeStrutBetween(`pier_sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, armY, postZ], [signX + dx, signY + 0.21 * S, postZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        }

        const compassMat = makeCanvasDecal('mat_pier_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.buoy });
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });
        mountSurfaceDecal('pier_sign_compass_front', signBoard, compassMat, [0.38 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('pier_sign_compass_back', signBoard, compassMat, [0.38 * S, 0.34 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });

        // Maritime Cargo Cluster (Clamped safely on rear-right seawall/pier corner)
        const crateX = -L.pierW * 0.30;
        const crateZ = L.seawallZ + 0.04 * S;
        const crateY = seawallBaseY + L.seawallH + 0.02 * S;
        const crate = markNamedPart(makeMesh('pier_cargo_crate', makeRecessedPanel(0.62 * S, 0.56 * S, 0.62 * S, 0.08 * S, 0.05 * S, 0.02 * S), matWood));
        crate.position.set(crateX, crateY + 0.28 * S, crateZ);
        crate.rotation.y = 0.18;
        animGroup.add(crate);

        const barrelX = crateX - 0.54 * S;
        const barrelZ = crateZ + 0.12 * S;
        const barrelH = 0.68 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 0.84, 0], [L.rBarrel, barrelH * 0.32],
            [L.rBarrel, barrelH * 0.68], [L.rBarrel * 0.84, barrelH], [0, barrelH]
        ], 14);
        const barrel = markNamedPart(makeMesh('pier_oak_barrel', barrelGeo, matWoodDark));
        barrel.position.set(barrelX, crateY, barrelZ);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const hoopGeo = makeLatheProfile([
            [0, -0.024 * S], [L.rBarrel * 1.03, -0.024 * S], [L.rBarrel * 1.05, 0],
            [L.rBarrel * 1.03, 0.024 * S], [0, 0.024 * S]
        ], 14);
        for (const [hi, hy] of [[1, barrelH * 0.24], [2, barrelH * 0.76]]) {
            const hoop = makeMesh(`pier_barrel_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(barrelX, crateY + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // Life Preserver Buoy leaning against front-left piling
        const buoyPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            buoyPts.push([Math.cos(a) * L.rBuoy, Math.sin(a) * L.rBuoy, 0]);
        }
        const buoyRing = markNamedPart(makeMesh('pier_life_buoy', makeTaperedTube(buoyPts, 0.068 * S, 20, 10, { closed: true }), matBuoy));
        buoyRing.position.set(pilingX - 0.22 * S, L.deckTopY + L.rBuoy + 0.04 * S, pilingZList[0] + 0.06 * S);
        buoyRing.rotation.set(0.18, -0.25, 0);
        animGroup.add(buoyRing);

        const strapGeo = makeRoundedBox(0.15 * S, 0.09 * S, 0.155 * S, 0.018 * S, 1, 2.5);
        for (const [si, sa] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]]) {
            const strap = makeMesh(`pier_buoy_strap_${si}`, strapGeo, matCream);
            strap.position.set(Math.cos(sa) * L.rBuoy, Math.sin(sa) * L.rBuoy, 0);
            strap.rotation.z = sa;
            buoyRing.add(strap);
        }
        strapGeo.dispose();
    }

    // 7. Standard Hardware Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.pierEndZ - 0.12 * S], [0, 0, 0], { accepts: ['character_foot_ik', 'prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.45 * S, seawallBaseY + L.seawallH + 0.04 * S, L.seawallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.deckTopY, pierMidZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pier_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, pierMidZ],
        halfExtents: [L.pierW * 0.5, L.deckTopY * 0.5, L.pierL * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_seawall',
        type: 'box',
        parentNode: animGroup,
        center: [0, seawallBaseY + L.seawallH * 0.5, L.seawallZ],
        halfExtents: [L.seawallW * 0.5, L.seawallH * 0.5, L.seawallD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_pier_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seabedH + L.waterH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.seabedH + L.waterH) * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}