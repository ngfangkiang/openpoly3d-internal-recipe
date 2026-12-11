// Asset: golden_scepter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (arcane_staff) | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Royal Gilded Scepter: wrapped grip, fluted shaft, heraldic calyx, 4-prong crown, volumetric core & astrolabe rings.

export const meta = {
    id: 'golden_scepter',
    name: 'Golden Scepter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'arcane_focus'],
    sceneTags: ['weapon', 'scepter', 'staff', 'royal', 'golden', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.78, step: 0.06 },
        crownScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.08 },
        ornamentStyle: { type: 'select', group: 'structure', default: 'sovereign', options: ['classic', 'ceremonial', 'astrolabe', 'sovereign'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sovereign Sun Scepter', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.56, crownScale: 1.0, ornamentStyle: 'sovereign', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Royal Marshal Baton', values: { rarity: 'rare', accentColor: '', shaftLength: 0.42, crownScale: 0.82, ornamentStyle: 'classic', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Imperial Grand Staff', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.78, crownScale: 1.22, ornamentStyle: 'sovereign', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Scepter', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.62, crownScale: 1.08, ornamentStyle: 'astrolabe', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceremonial Regalia', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.48, crownScale: 1.14, ornamentStyle: 'ceremonial', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_golden_crown', 'aegis_kite_shield', 'arcane_spell_tome', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        makeVolumetricShellPair, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerMaterialEffect,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.42, 0.78, 0.56);
    const crownScale = clamp(options.crownScale, 0.82, 1.22, 1.0);
    const ornamentStyle = pick(options.ornamentStyle, ['classic', 'ceremonial', 'astrolabe', 'sovereign'], 'sovereign');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, crownScale, ornamentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });
    const hasOrbitalRings = ornamentStyle === 'astrolabe' || ornamentStyle === 'sovereign';
    const hasRoyalTassel = ornamentStyle === 'ceremonial' || ornamentStyle === 'sovereign';

    const PALETTES = {
        rare: { gold: '#D8B25E', trim: '#525964', velvet: '#244A85', tassel: '#2F6FD6', enamel: '#1D3557', glow: '#2F81F7' },
        epic: { gold: '#DFB354', trim: '#4B3A63', velvet: '#4A255E', tassel: '#9B5DE5', enamel: '#2D1B4E', glow: '#B36BFF' },
        legendary: { gold: '#E5B44C', trim: '#7A5226', velvet: '#7E1D2D', tassel: '#C93B4B', enamel: '#1D3E72', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        crownS: crownScale,
        gripLen: 0.24 * S,
        rGrip: 0.024 * S,
        shaftLen: shaftLength * S,
        rShaft: 0.022 * S,
        calyxH: 0.115 * crownScale * S,
        rCalyx: 0.078 * crownScale * S,
        crownH: 0.245 * crownScale * S,
        rCrown: 0.128 * crownScale * S,
        rDiadem: 0.052 * crownScale * S,
        rCore: 0.048 * crownScale * S,
        rRing1: 0.072 * crownScale * S,
        rRing2: 0.088 * crownScale * S,
        finialH: 0.095 * crownScale * S
    });

    const matGold = makeMat('mat_scepter_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_scepter_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matVelvet = makeMat('mat_scepter_velvet', 'secondary_trim', {
        color: pal.velvet, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scepter_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEnamel = makeMat('mat_scepter_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.42, metalness: 0.08
    });
    const matGem = makeMat('mat_scepter_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.25] });

    const matHalo = makeMat('mat_scepter_halo', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scepter_gold) matByName.mat_scepter_gold.color.set(p.gold);
        if (matByName.mat_scepter_trim) matByName.mat_scepter_trim.color.set(p.trim);
        if (matByName.mat_scepter_velvet) matByName.mat_scepter_velvet.color.set(p.velvet);
        if (matByName.mat_scepter_tassel) matByName.mat_scepter_tassel.color.set(p.tassel);
        if (matByName.mat_scepter_enamel) matByName.mat_scepter_enamel.color.set(p.enamel);
        if (matByName.mat_scepter_gem) {
            matByName.mat_scepter_gem.color.set(g);
            setDayEmissive(matByName.mat_scepter_gem, g, 0.42);
            setNightEmissive(matByName.mat_scepter_gem, g, 1.55);
        }
        if (matByName.mat_scepter_halo) {
            matByName.mat_scepter_halo.color.set(g);
            setDayEmissive(matByName.mat_scepter_halo, g, 0.20);
            setNightEmissive(matByName.mat_scepter_halo, g, 0.85);
        }
    });

    // 1. Ergonomic Sculpted Grip & Pommel (Grip Center Locked at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matVelvet, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'scepter_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Stepped Fluted Shaft & Decorative Mid-Collar
    const shaftBaseY = gripRes.topY - 0.015 * S;
    const shaftTopY = gripRes.topY + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.38, 0.004 * S],
        [L.rShaft * 1.44, 0.024 * S],
        [L.rShaft * 1.06, 0.042 * S],
        [L.rShaft * 0.96, L.shaftLen * 0.45],
        [L.rShaft * 1.12, L.shaftLen * 0.84],
        [L.rShaft * 1.36, L.shaftLen * 0.96],
        [L.rShaft * 1.25, L.shaftLen + 0.015 * S],
        [0, L.shaftLen + 0.015 * S]
    ], 14, null, 38);
    const shaftMesh = markNamedPart(makeMesh('scepter_shaft', shaftGeo, matGold));
    shaftMesh.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const midCollarY = gripRes.topY + L.shaftLen * 0.44;
    const midCollarGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rShaft * 1.25, -0.040 * S],
        [L.rShaft * 1.65, -0.018 * S],
        [L.rShaft * 1.82, 0],
        [L.rShaft * 1.65, 0.018 * S],
        [L.rShaft * 1.25, 0.040 * S],
        [0, 0.042 * S]
    ], 12, null, 34);
    const midCollar = markNamedPart(makeMesh('scepter_mid_collar', midCollarGeo, matTrim));
    midCollar.position.set(0, midCollarY, 0);
    animGroup.add(midCollar);
    midCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const stud = makeMesh(`scepter_mid_stud_${i}`, studGeo, i % 2 === 0 ? matGem : matGold);
        stud.position.set(Math.cos(ang) * (L.rShaft * 1.76), midCollarY, Math.sin(ang) * (L.rShaft * 1.76));
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 3. Flared Imperial Calyx & Heraldic Medallions (Front +Z & Back -Z)
    const calyxBaseY = shaftTopY - 0.018 * S;
    const calyxTopY = shaftTopY + L.calyxH;
    const calyxGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.55, 0.006 * S],
        [L.rShaft * 1.35, L.calyxH * 0.24],
        [L.rCalyx * 0.76, L.calyxH * 0.56],
        [L.rCalyx * 1.02, L.calyxH * 0.88],
        [L.rCalyx * 0.92, L.calyxH + 0.018 * S],
        [0, L.calyxH + 0.018 * S]
    ], 16, null, 34);
    const calyxMesh = markNamedPart(makeMesh('scepter_calyx_base', calyxGeo, matGold));
    calyxMesh.position.set(0, calyxBaseY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        const rad = L.rCalyx * 0.94;
        hexPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const calyxCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.036 * L.crownS * S, 0.008 * S, {
        axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const calyxCollar = markNamedPart(makeMesh('scepter_calyx_collar', calyxCollarGeo, matTrim));
    calyxCollar.position.set(0, shaftTopY + L.calyxH * 0.58, 0);
    animGroup.add(calyxCollar);
    calyxCollarGeo.dispose();

    const crestMat = makeCanvasDecal('mat_scepter_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.enamel;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * h * 0.34);
            ctx2d.lineTo(cx + Math.cos(a + 0.22) * w * 0.14, cy + Math.sin(a + 0.22) * h * 0.14);
            ctx2d.lineTo(cx + Math.cos(a - 0.22) * w * 0.14, cy + Math.sin(a - 0.22) * h * 0.14);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.13, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32, clipCircle: true });

    const medRadius = 0.036 * L.crownS * S;
    const medPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI * 2) / 12;
        medPts.push([Math.cos(a) * medRadius, Math.sin(a) * medRadius]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.020 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.12);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const med = makeMesh(`calyx_medallion_${tag}`, medGeo, matEnamel);
        med.position.set(0, shaftTopY + L.calyxH * 0.60, sz * (L.rCalyx * 0.86));
        animGroup.add(med);
        mountSurfaceDecal(`calyx_crest_${tag}`, med, crestMat, [medRadius * 1.65, medRadius * 1.65], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    medGeo.dispose();

    // 4. Sculpted 4-Prong Golden Crown, Volute Scrolls & Upper Diadem
    const coreY = calyxTopY + L.crownH * 0.48;
    const diademY = calyxTopY + L.crownH;
    const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * L.crownS * S, -0.022 * L.crownS * S],
        [0.024 * L.crownS * S, -0.016 * L.crownS * S],
        [0.032 * L.crownS * S, 0.012 * L.crownS * S],
        [0.010 * L.crownS * S, 0.028 * L.crownS * S],
        [-0.018 * L.crownS * S, 0.018 * L.crownS * S]
    ], 0.020 * L.crownS * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const crownRivetGeo = new THREE.SphereGeometry(0.013 * L.crownS * S, 8, 6);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const pts = [
            [ca * L.rCalyx * 0.68, calyxTopY - 0.018 * S, sa * L.rCalyx * 0.68],
            [ca * L.rCrown * 0.98, calyxTopY + L.crownH * 0.24, sa * L.rCrown * 0.98],
            [ca * L.rCrown * 1.04, coreY, sa * L.rCrown * 1.04],
            [ca * L.rCrown * 0.86, calyxTopY + L.crownH * 0.78, sa * L.rCrown * 0.86],
            [ca * L.rDiadem * 0.68, diademY + 0.008 * S, sa * L.rDiadem * 0.68]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, [
            0.018 * L.crownS * S, 0.016 * L.crownS * S, 0.014 * L.crownS * S, 0.012 * L.crownS * S, 0.013 * L.crownS * S
        ], 16, 8, { profile: 'd_trim', normalHint: [ca, 0, sa], aspect: 1.25 }), 0.15);
        animGroup.add(makeMesh(`crown_prong_${i}`, prongGeo, matGold));
        prongGeo.dispose();

        const scroll = makeMesh(`prong_scroll_${i}`, scrollGeo, matTrim);
        scroll.position.set(ca * (L.rCrown * 0.96), calyxTopY + L.crownH * 0.30, sa * (L.rCrown * 0.96));
        scroll.rotation.y = -ang;
        animGroup.add(scroll);

        const riv = makeMesh(`crown_rivet_${i}`, crownRivetGeo, i % 2 === 0 ? matGem : matGold);
        riv.position.set(ca * (L.rCrown * 1.09), coreY, sa * (L.rCrown * 1.09));
        animGroup.add(riv);
    }
    scrollGeo.dispose();
    crownRivetGeo.dispose();

    const diademGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rDiadem * 0.88, -0.014 * S],
        [L.rDiadem * 1.12, 0.006 * S],
        [L.rDiadem * 0.96, 0.026 * S],
        [L.rDiadem * 0.56, 0.036 * S],
        [0, 0.038 * S]
    ], 14, null, 34);
    const diademMesh = markNamedPart(makeMesh('scepter_crown_diadem', diademGeo, matGold));
    diademMesh.position.set(0, diademY, 0);
    animGroup.add(diademMesh);
    diademGeo.dispose();

    // 5. Royal Fleur-de-Lis Finial Crest
    const finialBaseY = diademY + 0.026 * S;
    const fW = 0.056 * L.crownS * S;
    const fH = L.finialH;
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-fW * 0.36, 0],
        [fW * 0.36, 0],
        [fW * 0.42, fH * 0.28],
        [fW * 0.95, fH * 0.46],
        [fW * 0.72, fH * 0.68],
        [fW * 0.28, fH * 0.52],
        [fW * 0.34, fH * 0.78],
        [0, fH],
        [-fW * 0.34, fH * 0.78],
        [-fW * 0.28, fH * 0.52],
        [-fW * 0.72, fH * 0.68],
        [-fW * 0.95, fH * 0.46],
        [-fW * 0.42, fH * 0.28]
    ], 0.022 * L.crownS * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
    const finialMesh = markNamedPart(makeMesh('scepter_finial_crest', finialGeo, matGold));
    finialMesh.position.set(0, finialBaseY, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const finialOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * L.crownS * S, 0)));
    const finialOrb = makeMesh('scepter_finial_orb', finialOrbGeo, matGem, false);
    finialOrb.position.set(0, finialBaseY + fH * 0.36, 0);
    animGroup.add(finialOrb);
    finialOrbGeo.dispose();

    // 6. Floating Arcane Energy Core (core_pivot) & Counter-Rotating Astrolabe Rings
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.86, 1.38, 0.86);
    const coreVol = makeVolumetricShellPair('scepter_core_crystal', coreGeo, matGem, matHalo, {
        coreScale: 0.82, gltfSafeOpaqueCore: true
    });
    coreVol.coreMesh.userData.allowFloat = true;
    coreVol.haloMesh.userData.allowFloat = true;
    corePivot.add(coreVol.group);
    coreGeo.dispose();

    if (hasOrbitalRings) {
        const beadGeo = new THREE.SphereGeometry(0.009 * L.crownS * S, 8, 6);

        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.42, 0, 0.26] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.005 * L.crownS * S, 8, 28);
        const ring1Mesh = makeMesh('scepter_ring_inner', ring1Geo, matGold, false);
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();
        for (const sx of [-1, 1]) {
            const b = makeMesh(`ring_1_bead_${sx > 0 ? 'l' : 'r'}`, beadGeo, matGem, false);
            b.position.set(sx * L.rRing1, 0, 0);
            b.userData.allowFloat = true;
            ring1Off.add(b);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, coreY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.46, 0, -0.28] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.0045 * L.crownS * S, 8, 32);
        const ring2Mesh = makeMesh('scepter_ring_outer', ring2Geo, matTrim, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();
        for (const sy of [-1, 1]) {
            const b = makeMesh(`ring_2_bead_${sy > 0 ? 't' : 'b'}`, beadGeo, matGold, false);
            b.position.set(0, sy * L.rRing2, 0);
            b.userData.allowFloat = true;
            ring2Off.add(b);
        }
        beadGeo.dispose();
    }

    // 7. Skinned Royal Pommel Tassel (tassel_pivot -> tassel_1..3_bone)
    if (hasRoyalTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 14);
        const pommelRing = makeMesh('scepter_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const capGeo = makeLatheProfile([
            [0, 0.006 * S], [0.014 * S, 0.004 * S], [0.018 * S, -0.018 * S], [0, -0.020 * S]
        ], 10, null, 32);
        tasselPivot.add(makeMesh('scepter_tassel_cap', capGeo, matGold));
        capGeo.dispose();

        const tassel = makeSkinnedTube('scepter_tassel', [
            [0, -0.010 * S, 0], [0.006 * S, -0.072 * S, -0.008 * S], [0.012 * S, -0.142 * S, -0.014 * S]
        ], [0.015 * S, 0.023 * S, 0.009 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    const tipY = finialBaseY + fH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, gripRes.topY + L.shaftLen * 0.28, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY + 0.015 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scepter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}