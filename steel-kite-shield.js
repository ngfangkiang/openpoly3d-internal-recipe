// Asset: steel_kite_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face, -Z harness)
// 5-Layer Hero Anatomy: Oak Core -> Brushed Steel Face -> Chunky Rim -> Umbo Core & Heraldry -> Rear Harness

export const meta = {
    id: 'steel_kite_shield',
    name: 'Steel Kite Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'blocking', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'kite_shield', 'steel', 'knight', 'paladin', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.94, min: 0.74, max: 1.14, step: 0.08 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.68, step: 0.06 },
        hasReinforcement: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tempered Steel Kite', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.94, shieldWidth: 0.56, hasReinforcement: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skirmisher Kite', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.74, shieldWidth: 0.44, hasReinforcement: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Bastion Kite', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.14, shieldWidth: 0.68, hasReinforcement: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Aegis Kite', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.98, shieldWidth: 0.58, hasReinforcement: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Heater Shield', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 0.86, shieldWidth: 0.64, hasReinforcement: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'knight_broad_sword', 'steel_heater_buckler', 'paladin_knight_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.74, 1.14, 0.94);
    const shieldWidth = clamp(options.shieldWidth, 0.44, 0.68, 0.56);
    const hasReinforcement = options.hasReinforcement !== undefined ? Boolean(options.hasReinforcement) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, hasReinforcement, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C4D0', trim: '#D4A24C', iron: '#3A414A', wood: '#6E4726', leather: '#5A3A22', cloth: '#2F6FD6', glow: '#4FC3F7' },
        epic: { steel: '#AEB9CC', trim: '#7A6898', iron: '#2A2F3B', wood: '#573720', leather: '#452E24', cloth: '#8B4FD6', glow: '#A371F7' },
        legendary: { steel: '#DCE4EC', trim: '#E0AF4F', iron: '#323842', wood: '#7A4F2B', leather: '#5E3820', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const h = shieldHeight * S;
    const w = shieldWidth * S;
    const L = strictLayout({
        S,
        h,
        w,
        hw: w * 0.5,
        yTop: h * 0.46,
        yShoulder: h * 0.24,
        yMid: -h * 0.08,
        yLower: -h * 0.34,
        yTip: -h * 0.54,
        woodD: 0.028 * S,
        faceD: 0.026 * S,
        coreZ: 0.062 * S,
        faceZ: 0.088 * S,
        rimZ: 0.084 * S,
        rRim: 0.020 * S,
        bossY: 0.0,
        bossZ: 0.104 * S,
        rBoss: 0.066 * S,
        rGrip: 0.017 * S,
        gripHalfH: 0.076 * S,
        decalSize: Math.min(w * 0.42, h * 0.24),
        decalOffsetY: h * 0.29,
        hasReinforcement
    });

    const matSteel = makeMat('mat_shd_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_shd_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_shd_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shd_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_steel) matByName.mat_shd_steel.color.set(p.steel);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_cloth) matByName.mat_shd_cloth.color.set(p.cloth);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.32);
            setNightEmissive(matByName.mat_shd_gem, g, 1.45);
        }
    });

    const kiteContour = (inset = 0) => {
        const cw = Math.max(0.08 * S, L.hw - inset);
        const ct = L.yTop - inset;
        const csh = L.yShoulder - inset * 0.25;
        const ctip = L.yTip + inset * 1.15;
        return [
            [0, ctip],
            [cw * 0.42, L.yLower + inset * 0.5],
            [cw * 0.80, L.yMid],
            [cw, csh],
            [cw * 0.92, ct - 0.044 * S],
            [cw * 0.46, ct],
            [0, ct + 0.018 * S],
            [-cw * 0.46, ct],
            [-cw * 0.92, ct - 0.044 * S],
            [-cw, csh],
            [-cw * 0.80, L.yMid],
            [-cw * 0.42, L.yLower + inset * 0.5]
        ];
    };

    // Layer 1: Seasoned oak rear structural core
    const woodGeo = makeBeveledExtrude(kiteContour(0.018 * S), L.woodD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    });
    const woodCore = markNamedPart(makeMesh('shield_wood_core', woodGeo, matWood));
    woodCore.position.set(0, 0, L.coreZ);
    animGroup.add(woodCore);
    woodGeo.dispose();

    // Layer 2: Primary brushed steel face plate
    const faceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kiteContour(0.010 * S), L.faceD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }), 0.14);
    const facePlate = markNamedPart(makeMesh('shield_face_plate', faceGeo, matSteel));
    facePlate.position.set(0, 0, L.faceZ);
    animGroup.add(facePlate);
    faceGeo.dispose();

    // Layer 3: Chunky forged wrap-around perimeter rim
    const rimPts = kiteContour(0.004 * S).map(([x, y]) => [x, y, L.rimZ]);
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, L.rRim, 44, 10, {
        profile: 'd_trim', closed: true, normalHint: [0, 0, 1], aspect: 1.45
    }), 0.12);
    const rimMesh = markNamedPart(makeMesh('shield_rim_frame', rimGeo, matTrim));
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Lower forged central deflection keel (below umbo boss to tip, leaving upper heraldry clear)
    const keelTopY = L.bossY - L.rBoss * 0.72;
    const keelBotY = L.yTip + 0.065 * S;
    const keelLen = Math.max(0.14 * S, keelTopY - keelBotY);
    const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -keelLen * 0.5],
        [0.022 * S, keelLen * 0.42],
        [0, keelLen * 0.5],
        [-0.022 * S, keelLen * 0.42]
    ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const keelMesh = markNamedPart(makeMesh('shield_lower_keel', keelGeo, matIron));
    keelMesh.position.set(0, (keelTopY + keelBotY) * 0.5, L.faceZ + 0.014 * S);
    animGroup.add(keelMesh);
    keelGeo.dispose();

    // Side forged wing ribs flanking the boss
    const wingSpan = L.hw * 0.62;
    for (const sx of [-1, 1]) {
        const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.018 * S],
            [wingSpan, -0.010 * S],
            [wingSpan, 0.010 * S],
            [0, 0.018 * S]
        ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
        const rib = makeMesh(`shield_boss_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matIron);
        rib.position.set(sx * (L.rBoss * 0.75), L.bossY, L.faceZ + 0.014 * S);
        if (sx < 0) rib.rotation.z = Math.PI;
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Layer 4: Central forged umbo boss + core_pivot energy crystal
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 1.18, 0],
        [L.rBoss * 1.14, 0.010 * S],
        [L.rBoss * 0.88, 0.018 * S],
        [L.rBoss * 0.68, 0.036 * S],
        [L.rBoss * 0.42, 0.042 * S],
        [0, 0.042 * S]
    ], 20), 0.14);
    const bossMesh = markNamedPart(makeMesh('shield_boss_base', bossGeo, matIron));
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, L.bossY, L.bossZ - 0.008 * S);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 0.76, 0],
        [L.rBoss * 0.72, 0.012 * S],
        [L.rBoss * 0.54, 0.020 * S],
        [0, 0.020 * S]
    ], 16), 0.12);
    const bezelMesh = markNamedPart(makeMesh('shield_boss_bezel', bezelGeo, matTrim));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.bossY, L.bossZ + 0.018 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const rRiv = 0.010 * S;
    const rivetGeo = new THREE.SphereGeometry(rRiv, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`shield_boss_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(ang) * L.rBoss * 0.96, L.bossY + Math.sin(ang) * L.rBoss * 0.96, L.bossZ + 0.006 * S);
        animGroup.add(riv);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bossY, L.bossZ + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    gemGeo.scale(1.0, 1.0, 0.65);
    corePivot.add(makeMesh('shield_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Unobstructed 512px Heraldry Emblem Decal on upper shield face
    const heraldryMat = makeCanvasDecal('mat_shd_heraldry', (ctx2d, cw, ch) => {
        drawCivilizationMotif(ctx2d, cw, ch, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.trim, accentColor: '#EEF5FB', transparentBg: false
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true, transparent: true });
    mountSurfaceDecal('shield_heraldry_decal', facePlate, heraldryMat, [L.decalSize, L.decalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [0, L.decalOffsetY], parent: animGroup
    });

    // Hero Asymmetry: Wax/brass purity seal & cloth pennant tab on upper-left rim
    const sealX = -L.hw * 0.78;
    const sealY = L.yTop - 0.052 * S;
    const sealGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.010 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const sealMesh = markNamedPart(makeMesh('shield_purity_seal', sealGeo, matCloth));
    sealMesh.rotation.x = Math.PI * 0.5;
    sealMesh.position.set(sealX, sealY, L.rimZ + 0.018 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const tabGeo = makeBeveledExtrude([
        [-0.014 * S, 0], [0.014 * S, 0], [0.018 * S, -0.095 * S], [0, -0.075 * S], [-0.018 * S, -0.095 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 });
    const tabMesh = markNamedPart(makeMesh('shield_seal_ribbon', tabGeo, matCloth));
    tabMesh.position.set(sealX, sealY - 0.010 * S, L.rimZ + 0.022 * S);
    tabMesh.rotation.z = 0.08;
    animGroup.add(tabMesh);
    tabGeo.dispose();

    // Optional Structure Knob: Corner Reinforcement Plates, Bottom Chape & Perimeter Studs
    if (L.hasReinforcement) {
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.085 * S, -0.018 * S], [0.085 * S, -0.018 * S],
            [0.068 * S, 0.026 * S], [0, 0.044 * S], [-0.068 * S, 0.026 * S]
        ], 0.044 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        const crownPlate = markNamedPart(makeMesh('shield_crown_plate', crownGeo, matTrim));
        crownPlate.position.set(0, L.yTop + 0.004 * S, L.rimZ + 0.006 * S);
        animGroup.add(crownPlate);
        crownGeo.dispose();

        for (const sx of [-1, 1]) {
            const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0], [0.072 * S, -0.016 * S], [0.064 * S, -0.082 * S], [-0.010 * S, -0.045 * S]
            ], 0.042 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
            const cornerPlate = makeMesh(`shield_corner_plate_${sx > 0 ? 'l' : 'r'}`, cornerGeo, matIron);
            cornerPlate.position.set(sx * (L.hw * 0.88), L.yTop - 0.032 * S, L.rimZ + 0.005 * S);
            if (sx > 0) cornerPlate.rotation.z = -0.35;
            else cornerPlate.rotation.z = 0.35;
            if (sx > 0) cornerPlate.position.x -= 0.048 * S;
            animGroup.add(cornerPlate);
            cornerGeo.dispose();
        }

        const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.045 * S], [0.056 * S, 0.068 * S], [0, 0.046 * S], [-0.056 * S, 0.068 * S]
        ], 0.044 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const chapeMesh = markNamedPart(makeMesh('shield_bottom_chape', chapeGeo, matTrim));
        chapeMesh.position.set(0, L.yTip + 0.034 * S, L.rimZ + 0.006 * S);
        animGroup.add(chapeMesh);
        chapeGeo.dispose();

        const rimRing = kiteContour(0.006 * S);
        for (let i = 0; i < rimRing.length; i++) {
            const [rx, ry] = rimRing[i];
            if (i === 0 || i === 6) continue;
            const stud = makeMesh(`shield_rim_stud_${i}`, rivetGeo, matSteel);
            stud.position.set(rx, ry, L.rimZ + L.rRim * 1.25);
            animGroup.add(stud);
        }
    }

    // Layer 5: Rear (-Z) Arm Harness, Iron Braces, Quilted Pad & Ergonomic Grip at [0, 0, 0]
    const backFaceZ = L.coreZ - L.woodD * 0.5 - 0.006 * S;
    const bracePositions = [L.yShoulder - 0.04 * S, L.yMid - 0.06 * S];
    for (const [bi, by] of bracePositions.entries()) {
        const bw = bi === 0 ? L.w * 0.78 : L.w * 0.58;
        const braceGeo = makeRoundedBox(bw, 0.034 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const brace = markNamedPart(makeMesh(`shield_back_brace_${bi}`, braceGeo, matIron));
        brace.position.set(0, by, backFaceZ - 0.002 * S);
        animGroup.add(brace);
        braceGeo.dispose();

        for (const sx of [-1, 1]) {
            const briv = makeMesh(`shield_back_rivet_${bi}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            briv.position.set(sx * (bw * 0.42), by, backFaceZ - 0.009 * S);
            animGroup.add(briv);
        }
    }

    // Quilted leather forearm cushion pad on -Z
    const padGeo = makeRoundedBox(0.145 * S, 0.25 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const armPad = markNamedPart(makeMesh('shield_arm_pad', padGeo, matLeather));
    armPad.position.set(-0.075 * S, -0.02 * S, backFaceZ - 0.008 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    // Sculpted ergonomic grip bar strictly centered at [0, 0, 0]
    const gripGeo = makeLatheProfile([
        [0, -L.gripHalfH],
        [L.rGrip * 0.92, -L.gripHalfH],
        [L.rGrip * 1.15, -L.gripHalfH * 0.55],
        [L.rGrip * 1.24, 0],
        [L.rGrip * 1.15, L.gripHalfH * 0.55],
        [L.rGrip * 0.92, L.gripHalfH],
        [0, L.gripHalfH]
    ], 14);
    const gripBar = markNamedPart(makeMesh('shield_grip_bar', gripGeo, matLeather));
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.14, -L.gripHalfH * 0.82, L.gripHalfH * 0.82, {
        turns: 5, width: 0.015 * S, thickness: 0.004 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', wrapGeo, matCloth);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    // Forged iron brackets & brass end-caps bridging grip bar [0, 0, 0] into rear wood core
    const bracketDepth = backFaceZ + 0.016 * S;
    for (const sy of [-1, 1]) {
        const capGeo = makeLatheProfile([
            [0, -0.010 * S], [L.rGrip * 1.32, -0.010 * S], [L.rGrip * 1.32, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const cap = makeMesh(`shield_grip_cap_${sy > 0 ? 'top' : 'bot'}`, capGeo, matTrim);
        cap.position.set(0, sy * L.gripHalfH, 0);
        animGroup.add(cap);
        capGeo.dispose();

        const brkGeo = makeRoundedBox(0.032 * S, 0.024 * S, bracketDepth, 0.006 * S, 2, 2.4);
        const brk = markNamedPart(makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, brkGeo, matIron));
        brk.position.set(0, sy * L.gripHalfH, bracketDepth * 0.5 - 0.004 * S);
        animGroup.add(brk);
        brkGeo.dispose();
    }

    // Twin curved leather forearm straps + brass buckles on -Z
    const strapYs = [0.055 * S, -0.095 * S];
    for (const [si, sy] of strapYs.entries()) {
        const strapGeo = makeTaperedTube([
            [-0.145 * S, sy, backFaceZ + 0.004 * S],
            [-0.150 * S, sy, backFaceZ - 0.038 * S],
            [-0.080 * S, sy, backFaceZ - 0.062 * S],
            [-0.010 * S, sy, backFaceZ - 0.038 * S],
            [-0.005 * S, sy, backFaceZ + 0.004 * S]
        ], 0.014 * S, 18, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
        const strap = markNamedPart(makeMesh(`shield_forearm_strap_${si + 1}`, strapGeo, matLeather));
        animGroup.add(strap);
        strapGeo.dispose();

        const bklGeo = makeRoundedBox(0.030 * S, 0.032 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const buckle = makeMesh(`shield_strap_buckle_${si + 1}`, bklGeo, matTrim);
        buckle.position.set(-0.080 * S, sy, backFaceZ - 0.064 * S);
        animGroup.add(buckle);
        bklGeo.dispose();
    }

    rivetGeo.dispose();

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bossY, L.bossZ + 0.058 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}