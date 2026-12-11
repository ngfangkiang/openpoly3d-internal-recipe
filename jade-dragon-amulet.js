// Asset: jade_dragon_amulet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Imperial Jade Bi-Disc Dragon Amulet on Rosewood Display Cradle (handheld_showcase / powerup_relic)
// Primary: Beveled Jade Bi-Disc + Coiling Dragon Relief | Secondary: Brass Bezel & Cradle | Tertiary: Spirit Pearl, Silk Tassel & Aura Ring

export const meta = {
    id: 'jade_dragon_amulet',
    name: 'Jade Dragon Amulet',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_relic', 'arcane_talisman'],
    sceneTags: ['amulet', 'jade', 'dragon', 'relic', 'talisman', 'loot', 'pickup', 'ancient_china', 'fantasy', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        jadeTier: { type: 'select', group: 'style', default: 'imperial', options: ['imperial', 'celadon', 'obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.115, max: 0.175, step: 0.015 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        hasAuraRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Jade Talisman', values: { jadeTier: 'imperial', accentColor: '', discRadius: 0.145, hasSilkTassel: true, hasAuraRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Celadon Charm', values: { jadeTier: 'celadon', accentColor: '', discRadius: 0.115, hasSilkTassel: false, hasAuraRing: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Dragon Bi-Disc', values: { jadeTier: 'imperial', accentColor: '', discRadius: 0.175, hasSilkTassel: true, hasAuraRing: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Awakened Spirit Jade', values: { jadeTier: 'obsidian', accentColor: '#00E5FF', discRadius: 0.15, hasSilkTassel: true, hasAuraRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ceremonial Tassel Pendant', values: { jadeTier: 'celadon', accentColor: '#FF9E2C', discRadius: 0.16, hasSilkTassel: true, hasAuraRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['imperial_jade_seal', 'dragon_phoenix_incense_burner', 'lacquered_relic_coffer', 'golden_scroll_talisman'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, makeSkinnedTube, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const jadeTier = pick(options.jadeTier, ['imperial', 'celadon', 'obsidian'], 'imperial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discRadius = clamp(options.discRadius, 0.115, 0.175, 0.145);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const hasAuraRing = options.hasAuraRing !== undefined ? Boolean(options.hasAuraRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ jadeTier, accentColor, discRadius, hasSilkTassel, hasAuraRing, nightMode, scale: S });

    const rarityMap = { imperial: 'legendary', obsidian: 'epic', celadon: 'rare' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[jadeTier] || 'legendary'
    });

    const PALETTES = {
        imperial: { jade: '#1E8F64', jadeDark: '#125B3F', brass: '#D4A24C', wood: '#5A361E', silk: '#B8293A', pearl: '#4FFFD0', eye: '#FF3B4E' },
        celadon: { jade: '#74BFA3', jadeDark: '#3E826A', brass: '#C8A862', wood: '#6E4726', silk: '#C94A3B', pearl: '#9CFFE0', eye: '#FF9E2C' },
        obsidian: { jade: '#1F3F3A', jadeDark: '#102421', brass: '#C79B52', wood: '#3A261A', silk: '#8C2342', pearl: '#00E5FF', eye: '#FF3B6B' }
    };
    const pal = PALETTES[jadeTier] || PALETTES.imperial;
    const pearlHex = resolveHex(accentColor, pal.pearl);

    const rDisc = discRadius * S;
    const L = strictLayout({
        S,
        rDisc,
        rHole: rDisc * 0.34,
        discThick: 0.032 * S,
        standW: rDisc * 1.62,
        standD: 0.115 * S,
        standH: 0.064 * S,
        discCy: 0.064 * S + rDisc * 0.94,
        rPearl: rDisc * 0.20,
        rAura: rDisc + 0.072 * S,
        hasSilkTassel,
        hasAuraRing
    });

    const matJade = makeMat('mat_amulet_jade', 'primary_surface', {
        color: pal.jade, roughness: 0.18, metalness: 0.06,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'cool'
    });
    const matJadeDark = makeMat('mat_amulet_jade_dark', 'secondary_trim', {
        color: pal.jadeDark, roughness: 0.28, metalness: 0.06,
        microKind: 'scales', aoMode: 'cool'
    });
    const matBrass = makeMat('mat_amulet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matWood = makeMat('mat_amulet_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSilk = makeMat('mat_amulet_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.80, metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matPearl = makeMat('mat_amulet_pearl', 'emissive_core', {
        color: pearlHex, roughness: 0.12, metalness: 0.10,
        emissive: pearlHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: pearlHex, dayEmissiveIntensity: 0.42,
        nightEmissive: pearlHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matEye = makeMat('mat_amulet_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.08, metalness: 0.15
    });

    const matSealDecal = makeCanvasDecal('mat_amulet_seal_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: '#2B1B12',
            primaryColor: '#D4A24C',
            accentColor: '#4FFFD0',
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.44, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.jadeTier] || PALETTES.imperial;
        const g = rHex(applied.accentColor, p.pearl);
        if (matByName.mat_amulet_jade) matByName.mat_amulet_jade.color.set(p.jade);
        if (matByName.mat_amulet_jade_dark) matByName.mat_amulet_jade_dark.color.set(p.jadeDark);
        if (matByName.mat_amulet_brass) matByName.mat_amulet_brass.color.set(p.brass);
        if (matByName.mat_amulet_wood) matByName.mat_amulet_wood.color.set(p.wood);
        if (matByName.mat_amulet_silk) matByName.mat_amulet_silk.color.set(p.silk);
        if (matByName.mat_amulet_eye) matByName.mat_amulet_eye.color.set(p.eye);
        if (matByName.mat_amulet_pearl) {
            matByName.mat_amulet_pearl.color.set(g);
            setDayEmissive(matByName.mat_amulet_pearl, g, 0.42);
            setNightEmissive(matByName.mat_amulet_pearl, g, 1.55);
        }
    });

    // ---- 1. Grounded Rosewood & Brass Display Cradle ----
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, 0.032 * S, L.standD, 0.008 * S, 2, 2.35, 0.94));
    const baseMesh = markNamedPart(makeMesh('stand_plinth_base', baseGeo, matWood));
    baseMesh.position.set(0, 0.022 * S, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const tierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.78, 0.028 * S, L.standD * 0.76, 0.007 * S, 2, 2.35, 0.92));
    const tierMesh = makeMesh('stand_plinth_tier', tierGeo, matWood);
    tierMesh.position.set(0, 0.048 * S, 0);
    animGroup.add(tierMesh);
    tierGeo.dispose();

    const footGeo = makeRoundedBox(0.030 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.3);
    const fx = L.standW * 0.40;
    const fz = L.standD * 0.36;
    for (const [idx, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const foot = makeMesh(`stand_foot_${idx}`, footGeo, matBrass);
        foot.position.set(sx * fx, 0.008 * S, sz * fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const armPts = [
            [sgn * L.rDisc * 0.44, 0.052 * S, 0],
            [sgn * L.rDisc * 0.56, 0.072 * S, 0],
            [sgn * L.rDisc * 0.46, L.discCy - L.rDisc * 0.86, 0]
        ];
        const armGeo = makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.010 * S], 10, 8, { profile: 'strap', aspect: 1.5 });
        animGroup.add(makeMesh(`stand_cradle_arm_${side}`, armGeo, matBrass));
        armGeo.dispose();
    }

    const backPlaqueGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.006 * S], [0.026 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    backPlaqueGeo.rotateX(-Math.PI * 0.5);
    const backPlaque = makeMesh('stand_back_plaque', backPlaqueGeo, matBrass);
    backPlaque.position.set(0, 0.032 * S, -L.standD * 0.48);
    animGroup.add(backPlaque);
    backPlaqueGeo.dispose();

    mountSurfaceDecal('stand_seal_decal', backPlaque, matSealDecal, [0.044 * S, 0.044 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 2. Primary Carved Jade Bi-Disc & Brass Bezel ----
    const discSegs = 28;
    const outerPts = [];
    const holePts = [];
    for (let i = 0; i < discSegs; i++) {
        const aOut = (i / discSegs) * Math.PI * 2;
        outerPts.push([Math.cos(aOut) * L.rDisc, Math.sin(aOut) * L.rDisc]);
        const aIn = -(i / discSegs) * Math.PI * 2;
        holePts.push([Math.cos(aIn) * L.rHole, Math.sin(aIn) * L.rHole]);
    }
    const discGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.discThick, 0.007 * S, {
        axis: 'z', bevelSegments: 2, holes: [holePts], smoothBevel: true
    }));
    const discMesh = markNamedPart(makeMesh('amulet_jade_disc', discGeo, matJade));
    discMesh.position.set(0, L.discCy, 0);
    animGroup.add(discMesh);
    discGeo.dispose();

    const bezelPts = [];
    const innerRingPts = [];
    for (let i = 0; i <= 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * (L.rDisc + 0.004 * S), L.discCy + Math.sin(a) * (L.rDisc + 0.004 * S), 0]);
        innerRingPts.push([Math.cos(a) * (L.rHole + 0.002 * S), L.discCy + Math.sin(a) * (L.rHole + 0.002 * S), 0]);
    }
    const bezelGeo = makeTaperedTube(bezelPts, 0.011 * S, 36, 8, { closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('amulet_outer_bezel', bezelGeo, matBrass)));
    bezelGeo.dispose();

    const innerRingGeo = makeTaperedTube(innerRingPts, 0.008 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.65, normalHint: [0, 0, 1] });
    animGroup.add(makeMesh('amulet_inner_ring', innerRingGeo, matBrass));
    innerRingGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, L.discThick + 0.014 * S, 0.005 * S, 2, 2.35));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const clasp = makeMesh(`amulet_clasp_${i + 1}`, claspGeo, matBrass);
        clasp.position.set(Math.cos(a) * (L.rDisc + 0.003 * S), L.discCy + Math.sin(a) * (L.rDisc + 0.003 * S), 0);
        clasp.rotation.z = a;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const rRivet = (L.rDisc + L.rHole) * 0.52;
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        for (const [sideTag, zSgn] of [['f', 1], ['b', -1]]) {
            const riv = makeMesh(`amulet_rivet_${sideTag}_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(a) * rRivet, L.discCy + Math.sin(a) * rRivet, zSgn * (L.discThick * 0.5 + 0.002 * S));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 3. Sculpted Coiling Dragon Relief (Front Hero + Back Cloud Relief) ----
    const dragonPts = [];
    const dragonRadii = [];
    const dragonSteps = 22;
    const rCoil = (L.rDisc + L.rHole) * 0.50;
    for (let i = 0; i <= dragonSteps; i++) {
        const u = i / dragonSteps;
        const ang = -Math.PI * 0.88 + u * Math.PI * 1.48;
        const wave = Math.sin(u * Math.PI * 4.0) * 0.011 * S;
        const r = rCoil + wave;
        const zOff = L.discThick * 0.5 + 0.008 * S + Math.sin(u * Math.PI) * 0.010 * S;
        dragonPts.push([Math.cos(ang) * r, L.discCy + Math.sin(ang) * r, zOff]);
        const rRad = (0.005 + 0.015 * Math.sin(Math.pow(u, 0.72) * Math.PI * 0.92)) * S;
        dragonRadii.push(rRad);
    }
    const dragonBodyGeo = makeTaperedTube(dragonPts, dragonRadii, 28, 10, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('amulet_dragon_body', dragonBodyGeo, matJadeDark)));
    dragonBodyGeo.dispose();

    const headPos = dragonPts[dragonSteps];
    const headBaseGeo = makeSmoothBlob(0.022 * S, { scaleX: 1.15, scaleY: 0.92, scaleZ: 1.10, amp: 0.04, seed: 17 });
    const headMesh = markNamedPart(makeMesh('amulet_dragon_head', headBaseGeo, matJadeDark));
    headMesh.position.set(headPos[0] - 0.010 * S, headPos[1] + 0.006 * S, headPos[2] + 0.006 * S);
    headMesh.rotation.set(0.18, -0.35, -0.45);
    animGroup.add(headMesh);
    headBaseGeo.dispose();

    const snoutGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.026 * S, 0.005 * S, 2, 2.35, 0.82);
    const snoutMesh = makeMesh('amulet_dragon_snout', snoutGeo, matJadeDark);
    snoutMesh.position.set(headPos[0] - 0.026 * S, headPos[1] - 0.004 * S, headPos[2] + 0.014 * S);
    snoutMesh.rotation.set(0.16, -0.45, -0.42);
    animGroup.add(snoutMesh);
    snoutGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    for (const [side, eyX, eyY, eyZ] of [['l', -0.012, 0.014, 0.021], ['r', -0.002, 0.008, 0.024]]) {
        const eye = makeMesh(`amulet_dragon_eye_${side}`, eyeGeo, matEye);
        eye.position.set(headPos[0] + eyX * S, headPos[1] + eyY * S, headPos[2] + eyZ * S);
        animGroup.add(eye);
    }
    eyeGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const hornPts = [
            [headPos[0] + 0.002 * S, headPos[1] + (0.014 + sgn * 0.005) * S, headPos[2] + 0.008 * S],
            [headPos[0] + 0.018 * S, headPos[1] + (0.026 + sgn * 0.010) * S, headPos[2] + 0.014 * S],
            [headPos[0] + 0.032 * S, headPos[1] + (0.022 + sgn * 0.015) * S, headPos[2] + 0.006 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.0055 * S, 0.004 * S, 0.0018 * S], 8, 6);
        animGroup.add(makeMesh(`amulet_dragon_horn_${side}`, hornGeo, matBrass));
        hornGeo.dispose();
    }

    const maneGeo = makeRoundedBox(0.010 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.3);
    for (let i = 0; i < 3; i++) {
        const mane = makeMesh(`amulet_dragon_mane_${i + 1}`, maneGeo, matBrass);
        mane.position.set(headPos[0] + (0.004 + i * 0.008) * S, headPos[1] + (0.002 - i * 0.009) * S, headPos[2] + 0.009 * S);
        mane.rotation.z = -0.55 - i * 0.2;
        animGroup.add(mane);
    }
    maneGeo.dispose();

    // Back-face carved cloud scrolls for 360-degree back_34 richness
    for (const [idx, startA] of [[1, 0.25], [2, 1.25]]) {
        const cloudPts = [];
        for (let k = 0; k <= 10; k++) {
            const u = k / 10;
            const a = (startA + u * 0.65) * Math.PI;
            const r = rCoil + Math.sin(u * Math.PI * 2) * 0.012 * S;
            cloudPts.push([Math.cos(a) * r, L.discCy + Math.sin(a) * r, -(L.discThick * 0.5 + 0.005 * S)]);
        }
        const cloudGeo = makeTaperedTube(cloudPts, [0.004 * S, 0.009 * S, 0.004 * S], 12, 6);
        animGroup.add(makeMesh(`amulet_back_cloud_${idx}`, cloudGeo, matJadeDark));
        cloudGeo.dispose();
    }

    // ---- 4. Central Spirit Pearl (core_pivot) & 4 Holding Claw Prongs ----
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const prongPts = [
            [Math.cos(a) * (L.rHole + 0.006 * S), L.discCy + Math.sin(a) * (L.rHole + 0.006 * S), 0],
            [Math.cos(a) * (L.rPearl * 1.15), L.discCy + Math.sin(a) * (L.rPearl * 1.15), 0.008 * S],
            [Math.cos(a) * (L.rPearl * 0.72), L.discCy + Math.sin(a) * (L.rPearl * 0.72), 0]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.0055 * S, 0.0042 * S, 0.0025 * S], 8, 6);
        animGroup.add(makeMesh(`amulet_claw_prong_${i + 1}`, prongGeo, matBrass));
        prongGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.discCy, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
    });
    const pearlGeo = makeFaceted(new THREE.OctahedronGeometry(L.rPearl, 1));
    corePivot.add(markNamedPart(makeMesh('amulet_spirit_pearl', pearlGeo, matPearl, false)));
    pearlGeo.dispose();

    // ---- 5. Top Cloud Bail & Auspicious Silk Knot ----
    const topY = L.discCy + L.rDisc;
    const bailPts = [
        [-0.022 * S, topY - 0.004 * S, 0],
        [-0.026 * S, topY + 0.028 * S, 0],
        [0, topY + 0.044 * S, 0],
        [0.026 * S, topY + 0.028 * S, 0],
        [0.022 * S, topY - 0.004 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 16, 8);
    animGroup.add(markNamedPart(makeMesh('amulet_top_bail', bailGeo, matBrass)));
    bailGeo.dispose();

    const knotGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.020 * S, 0.006 * S, 2, 2.4);
    const knotMesh = makeMesh('amulet_top_knot', knotGeo, matSilk);
    knotMesh.position.set(0, topY + 0.046 * S, 0);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const topBeadGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const topBead = makeMesh('amulet_top_bead', topBeadGeo, matJade);
    topBead.position.set(0, topY + 0.064 * S, 0);
    animGroup.add(topBead);
    topBeadGeo.dispose();

    // ---- 6. Optional Skinned Silk Tassel (Structure Knob 1) ----
    if (L.hasSilkTassel) {
        const tasselX = L.rDisc + 0.020 * S;
        const tasselY = L.discCy - 0.005 * S;
        const loopPts = [
            [L.rDisc - 0.004 * S, tasselY + 0.010 * S, 0],
            [tasselX, tasselY + 0.006 * S, 0],
            [tasselX, tasselY - 0.012 * S, 0],
            [L.rDisc - 0.004 * S, tasselY - 0.014 * S, 0]
        ];
        const loopGeo = makeTaperedTube(loopPts, 0.005 * S, 10, 6);
        animGroup.add(makeMesh('amulet_tassel_loop', loopGeo, matBrass));
        loopGeo.dispose();

        const tasselLen = Math.max(0.095 * S, L.discCy - 0.052 * S);
        const cordPts = [
            [tasselX, tasselY - 0.006 * S, 0],
            [tasselX + 0.008 * S, tasselY - tasselLen * 0.38, 0.005 * S],
            [tasselX + 0.014 * S, tasselY - tasselLen * 0.72, 0.008 * S],
            [tasselX + 0.016 * S, tasselY - tasselLen, 0.006 * S]
        ];
        const tasselRig = makeSkinnedTube('amulet_silk_tassel', cordPts, [0.0055 * S, 0.006 * S, 0.011 * S, 0.018 * S], matSilk, {
            boneCount: 3, bonePrefix: 'tassel', parent: animGroup, ignoreGroundAlign: true, tubularSeg: 14, radialSeg: 8
        });
        for (const b of tasselRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] } });
        }

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.014 * S, 0.010 * S], [0.008 * S, 0.020 * S], [0, 0.020 * S]
        ], 12));
        const bellMesh = makeMesh('amulet_tassel_bell', bellGeo, matBrass);
        bellMesh.position.set(0, -0.010 * S, 0);
        tasselRig.bones[1].add(bellMesh);
        bellGeo.dispose();
    }

    // ---- 7. Optional Orbiting Celestial Aura Ring (Structure Knob 2) ----
    if (L.hasAuraRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.discCy, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.18, 0, -0.12] });

        const auraPts = [];
        for (let i = 0; i <= 36; i++) {
            const a = (i / 36) * Math.PI * 2;
            auraPts.push([Math.cos(a) * L.rAura, 0, Math.sin(a) * L.rAura]);
        }
        const auraGeo = makeTaperedTube(auraPts, 0.0055 * S, 40, 8, { closed: true, profile: 'strap', aspect: 1.4, normalHint: [0, 1, 0] });
        const auraMesh = markNamedPart(makeMesh('amulet_aura_ring', auraGeo, matBrass, false));
        auraMesh.userData.allowFloat = true;
        auraMesh.userData.ignoreGroundAlign = true;
        ring1Offset.add(auraMesh);
        auraGeo.dispose();

        const charmGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const charm = makeMesh(`amulet_aura_charm_${i + 1}`, charmGeo, matPearl, false);
            charm.position.set(Math.cos(a) * L.rAura, 0, Math.sin(a) * L.rAura);
            charm.userData.allowFloat = true;
            charm.userData.ignoreGroundAlign = true;
            ring1Offset.add(charm);
        }
        charmGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.discCy, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_amulet_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}