// Asset: brass_war_horn | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi curved brass war horn with hollow flared bell, spiral leather grip, heraldic medallion, resonance core_pivot, and skinned war tassel.

export const meta = {
    id: 'brass_war_horn',
    name: 'Brass War Horn',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'sound_emitter', 'energy_core'],
    sceneTags: ['weapon', 'horn', 'war_horn', 'brass', 'viking', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'forged_bronze', 'runic_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornLength: { type: 'number', group: 'proportion', default: 0.68, min: 0.52, max: 0.86, step: 0.06 },
        bellFlare: { type: 'number', group: 'proportion', default: 0.155, min: 0.115, max: 0.205, step: 0.015 },
        hasWarTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass War Horn', values: { finish: 'royal_brass', accentColor: '', hornLength: 0.68, bellFlare: 0.155, hasWarTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Signal Horn', values: { finish: 'forged_bronze', accentColor: '', hornLength: 0.52, bellFlare: 0.115, hasWarTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign War Oliphant', values: { finish: 'runic_gold', accentColor: '', hornLength: 0.86, bellFlare: 0.205, hasWarTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Nightcaller', values: { finish: 'runic_gold', accentColor: '#00E5FF', hornLength: 0.74, bellFlare: 0.165, hasWarTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Siege Broadbell', values: { finish: 'forged_bronze', accentColor: '#FF9E2C', hornLength: 0.62, bellFlare: 0.190, hasWarTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_battle_axe', 'nordic_round_shield', 'war_banner_standard', 'leather_belt_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeTaperedTube, makeLatheProfile,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_brass', 'forged_bronze', 'runic_gold'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornLength = clamp(options.hornLength, 0.52, 0.86, 0.68);
    const bellFlare = clamp(options.bellFlare, 0.115, 0.205, 0.155);
    const hasWarTassel = options.hasWarTassel !== undefined ? Boolean(options.hasWarTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, hornLength, bellFlare, hasWarTassel, nightMode, scale: S });

    const rarityMap = { forged_bronze: 'rare', royal_brass: 'epic', runic_gold: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'epic'
    });

    const PALETTES = {
        royal_brass: { brass: '#D4A24C', trim: '#5A4634', core: '#2A2F36', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' },
        forged_bronze: { brass: '#B67F45', trim: '#3D3733', core: '#24282E', leather: '#473020', tassel: '#2F6FD6', glow: '#F2A93B' },
        runic_gold: { brass: '#E2B659', trim: '#4A3A58', core: '#232630', leather: '#4A2C2A', tassel: '#A3384C', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornLen: hornLength * S,
        rThroat: 0.017 * S,
        rMid: 0.072 * S,
        rBell: bellFlare * S,
        bellLen: 0.165 * S,
        mouthLen: 0.068 * S,
        rRivet: 0.0085 * S,
        hasWarTassel
    });

    const matBrass = makeMat('mat_horn_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_horn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_horn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78
    });
    const matLeather = makeMat('mat_horn_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_horn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_horn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_brass) matByName.mat_horn_brass.color.set(p.brass);
        if (matByName.mat_horn_trim) matByName.mat_horn_trim.color.set(p.trim);
        if (matByName.mat_horn_leather) matByName.mat_horn_leather.color.set(p.leather);
        if (matByName.mat_horn_tassel) matByName.mat_horn_tassel.color.set(p.tassel);
        if (matByName.mat_horn_gem) {
            matByName.mat_horn_gem.color.set(g);
            setDayEmissive(matByName.mat_horn_gem, g, 0.35);
            setNightEmissive(matByName.mat_horn_gem, g, 1.45);
        }
    });

    const evalHornPos = (u) => {
        const s = u - 0.30;
        const y = L.hornLen * (0.92 * s - 0.32 * s * s);
        const z = L.hornLen * (0.28 * s + 0.48 * s * s);
        return [0, y, z];
    };

    const evalHornTangent = (u) => {
        const s = u - 0.30;
        const dy = 0.92 - 0.64 * s;
        const dz = 0.28 + 0.96 * s;
        const inv = 1 / Math.hypot(dy, dz);
        return [0, dy * inv, dz * inv];
    };

    const evalHornRadius = (u) => {
        const tBell = Math.max(0, (u - 0.56) / 0.44);
        return L.rThroat + (L.rMid - L.rThroat) * Math.pow(u, 1.15) + (L.rBell * 0.46 - L.rMid) * Math.pow(tBell, 2.1);
    };

    const evalHornTiltX = (u) => {
        const t = evalHornTangent(u);
        return Math.atan2(t[2], t[1]);
    };

    const bodyPts = [];
    const bodyRadii = [];
    const bodySteps = 18;
    for (let i = 0; i <= bodySteps; i++) {
        const u = (i / bodySteps) * 0.86;
        bodyPts.push(evalHornPos(u));
        bodyRadii.push(evalHornRadius(u));
    }
    const bodyGeo = makeTaperedTube(bodyPts, bodyRadii, lodSeg(26, 16), lodSeg(18, 12), {
        normalHint: [1, 0, 0], capEnds: true
    });
    const bodyMesh = markNamedPart(makeMesh('horn_main_body', bodyGeo, matBrass));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const bellBasePos = evalHornPos(0.84);
    const bellTiltX = evalHornTiltX(0.86);
    const bellTan = evalHornTangent(0.86);
    const rBellBase = evalHornRadius(0.84);
    const bellProfile = [
        [0, -0.022 * S],
        [rBellBase * 0.94, -0.022 * S],
        [rBellBase * 1.02, 0.0],
        [rBellBase * 1.18, L.bellLen * 0.32],
        [rBellBase * 1.48, L.bellLen * 0.64],
        [L.rBell * 0.88, L.bellLen * 0.86],
        [L.rBell * 1.02, L.bellLen * 0.94],
        [L.rBell * 1.04, L.bellLen * 1.00],
        [L.rBell * 0.96, L.bellLen * 1.035],
        [L.rBell * 0.86, L.bellLen * 0.99],
        [L.rBell * 0.76, L.bellLen * 0.86],
        [rBellBase * 1.10, L.bellLen * 0.56],
        [rBellBase * 0.74, L.bellLen * 0.24],
        [rBellBase * 0.48, L.bellLen * 0.08],
        [0, L.bellLen * 0.05]
    ];
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellProfile, lodSeg(24, 14)), 0.12);
    const bellMesh = markNamedPart(makeMesh('horn_bell_flare', bellGeo, matBrass));
    bellMesh.position.set(bellBasePos[0], bellBasePos[1], bellBasePos[2]);
    bellMesh.rotation.x = bellTiltX;
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, L.bellLen * 0.06],
        [rBellBase * 0.44, L.bellLen * 0.08],
        [rBellBase * 0.62, L.bellLen * 0.26],
        [rBellBase * 0.36, L.bellLen * 0.34],
        [0, L.bellLen * 0.36]
    ], lodSeg(16, 10));
    const boreMesh = makeMesh('horn_bell_bore_core', boreGeo, matCore);
    boreMesh.position.set(bellBasePos[0], bellBasePos[1], bellBasePos[2]);
    boreMesh.rotation.x = bellTiltX;
    animGroup.add(boreMesh);
    boreGeo.dispose();

    const mouthBasePos = evalHornPos(0.0);
    const mouthTiltX = evalHornTiltX(0.0);
    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.mouthLen],
        [L.rThroat * 1.65, -L.mouthLen],
        [L.rThroat * 1.85, -L.mouthLen * 0.84],
        [L.rThroat * 1.25, -L.mouthLen * 0.56],
        [L.rThroat * 0.88, -L.mouthLen * 0.28],
        [L.rThroat * 1.18, 0.012 * S],
        [0, 0.012 * S]
    ], lodSeg(18, 12)), 0.12);
    const mouthMesh = markNamedPart(makeMesh('horn_mouthpiece_cup', mouthGeo, matBrass));
    mouthMesh.position.set(mouthBasePos[0], mouthBasePos[1], mouthBasePos[2]);
    mouthMesh.rotation.x = mouthTiltX;
    animGroup.add(mouthMesh);
    mouthGeo.dispose();

    const mouthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rThroat * 1.38, -0.018 * S],
        [L.rThroat * 1.48, 0.0],
        [L.rThroat * 1.38, 0.018 * S],
        [0, 0.018 * S]
    ], lodSeg(16, 10)), 0.12);
    const mouthCollarPos = evalHornPos(0.04);
    const mouthCollar = makeMesh('horn_mouthpiece_collar', mouthCollarGeo, matTrim);
    mouthCollar.position.set(mouthCollarPos[0], mouthCollarPos[1], mouthCollarPos[2]);
    mouthCollar.rotation.x = evalHornTiltX(0.04);
    animGroup.add(mouthCollar);
    mouthCollarGeo.dispose();

    const gripPts = [];
    const gripRadii = [];
    for (let i = 0; i <= 10; i++) {
        const u = 0.18 + (i / 10) * 0.24;
        gripPts.push(evalHornPos(u));
        gripRadii.push(evalHornRadius(u) + 0.0055 * S);
    }
    const gripSleeveGeo = makeTaperedTube(gripPts, gripRadii, lodSeg(14, 10), lodSeg(14, 10), {
        normalHint: [1, 0, 0], capEnds: true
    });
    const gripSleeve = markNamedPart(makeMesh('horn_grip_sleeve', gripSleeveGeo, matLeather));
    animGroup.add(gripSleeve);
    gripSleeveGeo.dispose();

    const spiralPts = [];
    const spiralTurns = 5.5;
    const spiralSamples = 44;
    for (let i = 0; i <= spiralSamples; i++) {
        const f = i / spiralSamples;
        const u = 0.195 + f * 0.21;
        const c = evalHornPos(u);
        const t = evalHornTangent(u);
        const r = evalHornRadius(u) + 0.0085 * S;
        const ang = f * Math.PI * 2 * spiralTurns;
        const nx = Math.cos(ang);
        const ny = -t[2] * Math.sin(ang);
        const nz = t[1] * Math.sin(ang);
        spiralPts.push([c[0] + nx * r, c[1] + ny * r, c[2] + nz * r]);
    }
    const spiralGeo = makeTaperedTube(spiralPts, 0.0048 * S, lodSeg(36, 20), 6, {
        profile: 'strap', aspect: 1.55, capEnds: true
    });
    const spiralMesh = makeMesh('horn_grip_spiral_wrap', spiralGeo, matLeather);
    animGroup.add(spiralMesh);
    spiralGeo.dispose();

    for (const [tag, uF] of [['bot', 0.175], ['top', 0.425]]) {
        const rF = evalHornRadius(uF);
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.016 * S],
            [rF + 0.010 * S, -0.016 * S],
            [rF + 0.014 * S, 0.0],
            [rF + 0.010 * S, 0.016 * S],
            [0, 0.016 * S]
        ], lodSeg(18, 12)), 0.12);
        const fPos = evalHornPos(uF);
        const fMesh = makeMesh(`horn_grip_ferrule_${tag}`, fGeo, matTrim);
        fMesh.position.set(fPos[0], fPos[1], fPos[2]);
        fMesh.rotation.x = evalHornTiltX(uF);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    const collarSpecs = [
        { name: 'horn_collar_mid', u: 0.56, halfH: 0.018 * S, extraR: 0.012 * S },
        { name: 'horn_collar_upper', u: 0.72, halfH: 0.024 * S, extraR: 0.014 * S },
        { name: 'horn_collar_bell', u: 0.85, halfH: 0.022 * S, extraR: 0.015 * S }
    ];
    for (const cs of collarSpecs) {
        const rC = evalHornRadius(cs.u);
        const cGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -cs.halfH],
            [rC + cs.extraR * 0.75, -cs.halfH],
            [rC + cs.extraR, -cs.halfH * 0.45],
            [rC + cs.extraR, cs.halfH * 0.45],
            [rC + cs.extraR * 0.75, cs.halfH],
            [0, cs.halfH]
        ], lodSeg(20, 12)), 0.14);
        const cPos = evalHornPos(cs.u);
        const cMesh = markNamedPart(makeMesh(cs.name, cGeo, matTrim));
        cMesh.position.set(cPos[0], cPos[1], cPos[2]);
        cMesh.rotation.x = evalHornTiltX(cs.u);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [rTag, uR, count, extraR] of [['mid', 0.56, 6, 0.013 * S], ['bell', 0.85, 6, 0.016 * S]]) {
        const cPos = evalHornPos(uR);
        const t = evalHornTangent(uR);
        const rRing = evalHornRadius(uR) + extraR;
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2 + Math.PI / count;
            const nx = Math.cos(ang);
            const ny = -t[2] * Math.sin(ang);
            const nz = t[1] * Math.sin(ang);
            const riv = makeMesh(`horn_rivet_${rTag}_${i}`, rivetGeo, matBrass);
            riv.position.set(cPos[0] + nx * rRing, cPos[1] + ny * rRing, cPos[2] + nz * rRing);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.012 * S],
        [L.rBell * 0.24, 0.026 * S],
        [L.rBell * 0.58, L.bellLen * 0.55],
        [L.rBell * 0.86, L.bellLen * 0.90],
        [L.rBell * 0.76, L.bellLen * 0.94],
        [L.rBell * 0.42, L.bellLen * 0.52],
        [0, 0.045 * S]
    ], 0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    for (let i = 0; i < 4; i++) {
        const ribHolder = new THREE.Group();
        ribHolder.position.set(bellBasePos[0], bellBasePos[1], bellBasePos[2]);
        ribHolder.rotation.x = bellTiltX;
        const rib = makeMesh(`horn_bell_rib_${i}`, ribGeo, matTrim);
        rib.rotation.y = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        ribHolder.add(rib);
        animGroup.add(ribHolder);
    }
    ribGeo.dispose();

    const crestPts2D = [];
    for (let i = 0; i <= 6; i++) {
        const u = 0.48 + (i / 6) * 0.34;
        const p = evalHornPos(u);
        const t = evalHornTangent(u);
        const r = evalHornRadius(u) - 0.008 * S;
        crestPts2D.push([p[2] - t[1] * r, p[1] + t[2] * r]);
    }
    for (let i = 6; i >= 0; i--) {
        const u = 0.48 + (i / 6) * 0.34;
        const p = evalHornPos(u);
        const t = evalHornTangent(u);
        const finH = (0.022 + 0.024 * Math.sin((i / 6) * Math.PI)) * S;
        const r = evalHornRadius(u) + finH;
        crestPts2D.push([p[2] - t[1] * r, p[1] + t[2] * r]);
    }
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts2D, 0.018 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const crestMesh = markNamedPart(makeMesh('horn_dorsal_crest', crestGeo, matTrim));
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const coreU = 0.72;
    const coreC = evalHornPos(coreU);
    const coreT = evalHornTangent(coreU);
    const coreR = evalHornRadius(coreU) + 0.018 * S;
    const corePos = [coreC[0], coreC[1] + coreT[2] * coreR, coreC[2] - coreT[1] * coreR];
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.034 * S, 0.010 * S, 2, 2.4), 0.14);
    const bezelMesh = markNamedPart(makeMesh('horn_core_bezel', bezelGeo, matCore));
    bezelMesh.position.set(corePos[0], corePos[1], corePos[2]);
    bezelMesh.rotation.x = evalHornTiltX(coreU) - Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [
        coreC[0], coreC[1] + coreT[2] * (coreR + 0.016 * S), coreC[2] - coreT[1] * (coreR + 0.016 * S)
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('horn_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bossU = 0.72;
    const bossC = evalHornPos(bossU);
    const bossR = evalHornRadius(bossU) + 0.012 * S;
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [0.038 * S, -0.012 * S],
        [0.042 * S, 0.004 * S],
        [0.034 * S, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(18, 12)), 0.14);
    const bossL = markNamedPart(makeMesh('horn_heraldry_boss_l', bossGeo, matBrass));
    bossL.position.set(bossR, bossC[1], bossC[2]);
    bossL.rotation.z = -Math.PI * 0.5;
    animGroup.add(bossL);

    const bossRMesh = makeMesh('horn_heraldry_boss_r', bossGeo, matTrim);
    bossRMesh.position.set(-bossR, bossC[1], bossC[2]);
    bossRMesh.rotation.z = Math.PI * 0.5;
    animGroup.add(bossRMesh);
    bossGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_horn_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.14, h * 0.5 + Math.sin(a) * h * 0.14);
            ctx2d.lineTo(w * 0.5 + Math.cos(a + 0.18) * w * 0.34, h * 0.5 + Math.sin(a + 0.18) * h * 0.34);
            ctx2d.lineTo(w * 0.5 + Math.cos(a - 0.18) * w * 0.34, h * 0.5 + Math.sin(a - 0.18) * h * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.15, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('horn_heraldry_decal', bossL, crestDecalMat, [0.058 * S, 0.058 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (L.hasWarTassel) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4), 0.12);
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const lugAnchors = [];
        for (const [lTag, uL] of [['lower', 0.14], ['upper', 0.68]]) {
            const c = evalHornPos(uL);
            const t = evalHornTangent(uL);
            const r = evalHornRadius(uL) + 0.006 * S;
            const pos = [c[0], c[1] - t[2] * r, c[2] + t[1] * r];
            const lug = makeMesh(`horn_lug_${lTag}`, lugGeo, matTrim);
            lug.position.set(pos[0], pos[1], pos[2]);
            animGroup.add(lug);

            const ringPos = [pos[0], pos[1] - 0.018 * S, pos[2] + 0.008 * S];
            const ring = makeMesh(`horn_ring_${lTag}`, ringGeo, matBrass);
            ring.position.set(ringPos[0], ringPos[1], ringPos[2]);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);
            lugAnchors.push(ringPos);
        }
        lugGeo.dispose();
        ringGeo.dispose();

        const pA = lugAnchors[0];
        const pB = lugAnchors[1];
        const cordPts = [
            pA,
            [0.018 * S, (pA[1] + pB[1]) * 0.5 - 0.085 * S, (pA[2] + pB[2]) * 0.5 + 0.055 * S],
            pB
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, lodSeg(16, 10), 6, { capEnds: true });
        const cordMesh = markNamedPart(makeMesh('horn_carry_cord', cordGeo, matLeather));
        animGroup.add(cordMesh);
        cordGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -0.020 * S],
            [0.015 * S, -0.020 * S],
            [0.011 * S, 0.0],
            [0, 0.0]
        ], 10);
        const tasselCap = makeMesh('horn_tassel_cap', capGeo, matBrass);
        tasselCap.position.set(pB[0], pB[1] - 0.012 * S, pB[2]);
        animGroup.add(tasselCap);
        capGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [pB[0], pB[1] - 0.024 * S, pB[2]], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('horn_war_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, 0.008 * S], [0.010 * S, -0.140 * S, 0.012 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const bellMouthPos = [
        bellBasePos[0] + bellTan[0] * L.bellLen,
        bellBasePos[1] + bellTan[1] * L.bellLen,
        bellBasePos[2] + bellTan[2] * L.bellLen
    ];
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('muzzle_fx', animGroup, bellMouthPos, [bellTiltX - Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_war_horn', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}