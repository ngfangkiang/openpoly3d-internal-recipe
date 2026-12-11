// Asset: iron_round_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi forged iron round shield (+Z face, grip-center [0,0,0]), stepped dome umbo + core_pivot, riveted rim, rear battens/pad/straps & skinned tassel.

export const meta = {
    id: 'iron_round_shield',
    name: 'Iron Round Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'defensive_block', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'round_shield', 'iron', 'nordic', 'dwarf_veteran', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'gilded_iron', 'runic_dark'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldDiameter: { type: 'number', group: 'proportion', default: 0.68, min: 0.54, max: 0.84, step: 0.06 },
        bossDepth: { type: 'number', group: 'proportion', default: 0.095, min: 0.070, max: 0.125, step: 0.01 },
        hasRimSpikes: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Iron Roundshield', values: { finish: 'forged_iron', accentColor: '', shieldDiameter: 0.68, bossDepth: 0.095, hasRimSpikes: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Skirmisher Targe', values: { finish: 'forged_iron', accentColor: '', shieldDiameter: 0.54, bossDepth: 0.070, hasRimSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Jarl War Roundshield', values: { finish: 'gilded_iron', accentColor: '', shieldDiameter: 0.84, bossDepth: 0.120, hasRimSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Aegis', values: { finish: 'runic_dark', accentColor: '#FF9E2C', shieldDiameter: 0.72, bossDepth: 0.105, hasRimSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spiked Iron Breaker', values: { finish: 'gilded_iron', accentColor: '#00E5FF', shieldDiameter: 0.66, bossDepth: 0.115, hasRimSpikes: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iron_bearded_axe', 'nordic_iron_helm', 'golden_aegis_greatsword', 'ironbound_war_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'gilded_iron', 'runic_dark'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldDiameter = clamp(options.shieldDiameter, 0.54, 0.84, 0.68);
    const bossDepth = clamp(options.bossDepth, 0.070, 0.125, 0.095);
    const hasRimSpikes = options.hasRimSpikes !== undefined ? Boolean(options.hasRimSpikes) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shieldDiameter, bossDepth, hasRimSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'forged_iron' ? 'rare' : 'epic'
    });

    const PALETTES = {
        forged_iron: { iron: '#6E7784', darkIron: '#3A414A', trim: '#B8C4D0', wood: '#6E4726', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' },
        gilded_iron: { iron: '#626C7A', darkIron: '#333942', trim: '#D4A24C', wood: '#7C512D', leather: '#52341E', cloth: '#2F6FD6', glow: '#F2A93B' },
        runic_dark: { iron: '#48505C', darkIron: '#272C34', trim: '#8F9AA8', wood: '#4B3220', leather: '#3B2820', cloth: '#8E2B3E', glow: '#FF7A1A' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShield = shieldDiameter * 0.5 * S;
    const rimW = clamp(shieldDiameter * 0.105, 0.052, 0.088, 0.068) * S;
    const L = strictLayout({
        S,
        rShield,
        rimW,
        rRimIn: rShield - rimW,
        rPlate: rShield - rimW * 0.72,
        rBoss: rShield * 0.30,
        rBossFlange: rShield * 0.37,
        bossDepth: bossDepth * S,
        zBack: 0.056 * S,
        bodyThick: 0.038 * S,
        zFront: 0.094 * S,
        gripLen: 0.21 * S,
        rGrip: 0.022 * S,
        hasRimSpikes
    });

    const matIron = makeMat('mat_shd_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matDarkIron = makeMat('mat_shd_dark_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_shd_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shd_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_iron) matByName.mat_shd_iron.color.set(p.iron);
        if (matByName.mat_shd_dark_iron) matByName.mat_shd_dark_iron.color.set(p.darkIron);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_wood) matByName.mat_shd_wood.color.set(p.wood);
        if (matByName.mat_shd_leather) matByName.mat_shd_leather.color.set(p.leather);
        if (matByName.mat_shd_cloth) matByName.mat_shd_cloth.color.set(p.cloth);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.28);
            setNightEmissive(matByName.mat_shd_gem, g, 1.55);
        }
    });

    const latheSeg = lodSeg(30, 18);

    // 1. Primary Core Backing Disc (watertight lathe rotated +Y -> +Z)
    const coreGeo = makeLatheProfile([
        [0, L.zBack],
        [L.rShield * 0.60, L.zBack + 0.002 * S],
        [L.rShield - 0.016 * S, L.zBack + 0.004 * S],
        [L.rShield - 0.012 * S, L.zFront - 0.010 * S],
        [L.rShield * 0.60, L.zFront - 0.006 * S],
        [0, L.zFront - 0.006 * S]
    ], latheSeg);
    const coreMesh = markNamedPart(makeMesh('shield_core_disc', coreGeo, matWood));
    coreMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 2. Stepped Forged Iron Front Plate (gently dished toward +Z)
    const faceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zFront - 0.012 * S],
        [L.rPlate, L.zFront - 0.012 * S],
        [L.rPlate, L.zFront + 0.004 * S],
        [L.rPlate * 0.72, L.zFront + 0.011 * S],
        [L.rPlate * 0.42, L.zFront + 0.016 * S],
        [0, L.zFront + 0.018 * S]
    ], latheSeg), 0.12);
    const facePlate = markNamedPart(makeMesh('shield_face_plate', faceGeo, matIron));
    facePlate.rotation.x = Math.PI * 0.5;
    animGroup.add(facePlate);
    faceGeo.dispose();

    // 3. Chunky Forged Iron Outer Rim Collar (wraps front & rear edge with stepped clearance)
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRimIn + 0.006 * S, L.zBack - 0.006 * S],
        [L.rShield - 0.010 * S, L.zBack - 0.008 * S],
        [L.rShield, L.zBack + 0.006 * S],
        [L.rShield + 0.006 * S, (L.zBack + L.zFront) * 0.5],
        [L.rShield, L.zFront + 0.008 * S],
        [L.rShield - 0.012 * S, L.zFront + 0.020 * S],
        [L.rRimIn + 0.004 * S, L.zFront + 0.018 * S],
        [L.rRimIn, L.zFront + 0.008 * S],
        [L.rRimIn, L.zBack + 0.002 * S],
        [L.rRimIn + 0.006 * S, L.zBack - 0.006 * S]
    ], latheSeg), 0.15);
    const rimMesh = markNamedPart(makeMesh('shield_iron_rim', rimGeo, matDarkIron));
    rimMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Inner bright trim ring bordering the rim
    const trimRingGeo = new THREE.TorusGeometry(L.rRimIn + 0.004 * S, 0.009 * S, 8, latheSeg);
    const trimRing = markNamedPart(makeMesh('shield_rim_trim_ring', trimRingGeo, matTrim));
    trimRing.position.set(0, 0, L.zFront + 0.015 * S);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    // 4. Central Forged Umbo (Boss Flange + Domed Boss + Bezel + core_pivot Gem)
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zFront + 0.008 * S],
        [L.rBossFlange, L.zFront + 0.008 * S],
        [L.rBossFlange, L.zFront + 0.022 * S],
        [L.rBossFlange - 0.010 * S, L.zFront + 0.028 * S],
        [0, L.zFront + 0.028 * S]
    ], lodSeg(24, 16)), 0.14);
    const flangeMesh = markNamedPart(makeMesh('shield_umbo_flange', flangeGeo, matDarkIron));
    flangeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const bossTopZ = L.zFront + L.bossDepth;
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zFront + 0.018 * S],
        [L.rBoss, L.zFront + 0.018 * S],
        [L.rBoss * 0.96, L.zFront + L.bossDepth * 0.42],
        [L.rBoss * 0.72, L.zFront + L.bossDepth * 0.78],
        [L.rBoss * 0.38, bossTopZ - 0.004 * S],
        [0, bossTopZ]
    ], lodSeg(24, 16)), 0.16);
    const domeMesh = markNamedPart(makeMesh('shield_umbo_dome', domeGeo, matTrim));
    domeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rBoss * 0.34, 0.010 * S, 8, 16);
    const bezelMesh = markNamedPart(makeMesh('shield_gem_bezel', bezelGeo, matDarkIron));
    bezelMesh.position.set(0, 0, bossTopZ - 0.002 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, bossTopZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rGem = clamp(L.rBoss * 0.28, 0.022 * S, 0.042 * S, 0.030 * S);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)), 0.12);
    const gemMesh = makeMesh('shield_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.0, 1.0, 0.68);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 5. Radial Iron Reinforcement Straps (0, 90, 180, 270 deg) + Rivets
    const strapLen = (L.rRimIn - L.rBossFlange) + 0.036 * S;
    const strapMidR = (L.rRimIn + L.rBossFlange) * 0.5;
    const strapW = 0.044 * S;
    const strapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-strapLen * 0.5, -strapW * 0.5],
        [strapLen * 0.5, -strapW * 0.38],
        [strapLen * 0.5, strapW * 0.38],
        [-strapLen * 0.5, strapW * 0.5]
    ], 0.015 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const strap = makeMesh(`shield_front_strap_${i}`, strapGeo, matDarkIron);
        strap.position.set(Math.cos(ang) * strapMidR, Math.sin(ang) * strapMidR, L.zFront + 0.014 * S);
        strap.rotation.z = ang;
        animGroup.add(strap);
    }
    strapGeo.dispose();

    // Chunky domed rivets on umbo flange (8) and outer rim (12)
    const rBossRivet = 0.011 * S;
    const bossRivetGeo = new THREE.SphereGeometry(rBossRivet, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rPos = L.rBossFlange - 0.014 * S;
        const riv = makeMesh(`shield_boss_rivet_${i}`, bossRivetGeo, matTrim);
        riv.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, L.zFront + 0.027 * S);
        riv.scale.set(1.0, 1.0, 0.65);
        animGroup.add(riv);
    }
    bossRivetGeo.dispose();

    const rRimRivet = 0.012 * S;
    const rimRivetGeo = new THREE.SphereGeometry(rRimRivet, 8, 6);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rPos = L.rRimIn + L.rimW * 0.48;
        const riv = makeMesh(`shield_rim_rivet_${i}`, rimRivetGeo, matTrim);
        riv.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, L.zFront + 0.020 * S);
        riv.scale.set(1.0, 1.0, 0.65);
        animGroup.add(riv);
    }
    rimRivetGeo.dispose();

    // 6. Hero Asymmetric Heraldic Medallion Plaque + Unobstructed Circular Canvas Decal (upper-left quadrant)
    const rPlaque = clamp(L.rShield * 0.19, 0.048 * S, 0.078 * S, 0.062 * S);
    const plaqueDist = (L.rBossFlange + L.rRimIn) * 0.51;
    const plaqueAng = Math.PI * 0.25;
    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rPlaque, 0],
        [rPlaque, 0.014 * S],
        [rPlaque * 0.88, 0.020 * S],
        [0, 0.020 * S]
    ], 18), 0.12);
    const plaqueMesh = markNamedPart(makeMesh('shield_crest_plaque', plaqueGeo, matDarkIron));
    plaqueMesh.rotation.x = Math.PI * 0.5;
    plaqueMesh.position.set(
        Math.cos(plaqueAng) * plaqueDist,
        Math.sin(plaqueAng) * plaqueDist,
        L.zFront + 0.008 * S
    );
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_shd_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.darkIron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.16);
        ctx2d.lineTo(cx + w * 0.24, cy);
        ctx2d.lineTo(cx, h * 0.84);
        ctx2d.lineTo(cx - w * 0.24, cy);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.30, metalness: 0.32,
        clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const decalDiam = rPlaque * 2 * 0.86;
    mountSurfaceDecal('shield_emblem_decal', plaqueMesh, crestMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric iron battle-clasp on lower-right rim
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.082 * S, L.bodyThick + 0.032 * S, 0.010 * S, 2, 2.4));
    const claspMesh = markNamedPart(makeMesh('shield_asymm_clasp', claspGeo, matTrim));
    const claspAng = -Math.PI * 0.25;
    claspMesh.position.set(
        Math.cos(claspAng) * (L.rShield - 0.016 * S),
        Math.sin(claspAng) * (L.rShield - 0.016 * S),
        (L.zBack + L.zFront) * 0.5 + 0.004 * S
    );
    claspMesh.rotation.z = claspAng;
    animGroup.add(claspMesh);
    claspGeo.dispose();

    // 7. Conditional Structure: Forged Rim Spikes & Clamps (hasRimSpikes)
    if (L.hasRimSpikes) {
        const spikeLen = 0.078 * S;
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.014 * S, -0.026 * S],
            [spikeLen, 0],
            [-0.014 * S, 0.026 * S]
        ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.064 * S, L.bodyThick + 0.030 * S, 0.009 * S, 2, 2.4));

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const spike = makeMesh(`shield_rim_spike_${i}`, spikeGeo, matTrim);
            spike.position.set(
                Math.cos(ang) * (L.rShield - 0.006 * S),
                Math.sin(ang) * (L.rShield - 0.006 * S),
                (L.zBack + L.zFront) * 0.5 + 0.004 * S
            );
            spike.rotation.z = ang;
            animGroup.add(spike);

            const rClamp = makeMesh(`shield_rim_clamp_${i}`, clampGeo, matDarkIron);
            rClamp.position.set(
                Math.cos(ang) * (L.rShield - 0.018 * S),
                Math.sin(ang) * (L.rShield - 0.018 * S),
                (L.zBack + L.zFront) * 0.5 + 0.004 * S
            );
            rClamp.rotation.z = ang;
            animGroup.add(rClamp);
        }
        spikeGeo.dispose();
        clampGeo.dispose();
    }

    // 8. Rear Ergonomics (-Z side: Iron Battens, Center Vertical Grip at [0,0,0], Leather Pad & Forearm Strap)
    const battenW = L.rShield * 1.48;
    const battenH = 0.044 * S;
    const battenD = 0.018 * S;
    const battenY = L.gripLen * 0.5 + 0.016 * S;
    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenW, battenH, battenD, 0.006 * S, 2, 2.4));
    for (const [idx, sy] of [-1, 1].entries()) {
        const batten = markNamedPart(makeMesh(`shield_rear_batten_${idx === 0 ? 'bot' : 'top'}`, battenGeo, matDarkIron));
        batten.position.set(0, sy * battenY, L.zBack - battenD * 0.32);
        animGroup.add(batten);
    }
    battenGeo.dispose();

    // Sculpted vertical grip bar centered strictly at [0, 0, 0]
    const gripCoreGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 0.92, -L.gripLen * 0.5],
        [L.rGrip * 1.06, -L.gripLen * 0.18],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 1.06, L.gripLen * 0.18],
        [L.rGrip * 0.92, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ], 14);
    const gripCore = markNamedPart(makeMesh('shield_grip_core', gripCoreGeo, matDarkIron));
    gripCore.position.set(0, 0, 0);
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        () => L.rGrip * 1.04,
        -L.gripLen * 0.40,
        L.gripLen * 0.40,
        { turns: 5.5, thickness: 0.005 * S, width: 0.022 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('shield_grip_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);
    gripWrapGeo.dispose();

    // Curved upper & lower handle brackets anchoring grip [0,0,0] into rear battens
    const collarGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rGrip * 1.38, -0.014 * S],
        [L.rGrip * 1.42, 0],
        [L.rGrip * 1.38, 0.014 * S],
        [0, 0.014 * S]
    ], 14);
    for (const [idx, sy] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'bot' : 'top';
        const collar = makeMesh(`shield_grip_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(0, sy * (L.gripLen * 0.46), 0);
        animGroup.add(collar);

        const bracketGeo = makeTaperedTube([
            [0, sy * (L.gripLen * 0.46), 0],
            [0, sy * (battenY - 0.012 * S), L.zBack * 0.45],
            [0, sy * battenY, L.zBack + 0.008 * S]
        ], [0.016 * S, 0.015 * S, 0.018 * S], 10, 8, { profile: 'strap', aspect: 0.52, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh(`shield_grip_bracket_${tag}`, bracketGeo, matDarkIron));
        bracketGeo.dispose();
    }
    collarGeo.dispose();

    // Padded leather forearm cushion + buckled forearm strap on rear -X side
    const padX = -L.rShield * 0.44;
    const padGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const padMesh = markNamedPart(makeMesh('shield_rear_pad', padGeo, matLeather));
    padMesh.position.set(padX, 0, L.zBack - 0.006 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const armStrapGeo = makeTaperedTube([
        [padX, -0.088 * S, L.zBack + 0.004 * S],
        [padX, -0.068 * S, L.zBack - 0.048 * S],
        [padX, 0, L.zBack - 0.062 * S],
        [padX, 0.068 * S, L.zBack - 0.048 * S],
        [padX, 0.088 * S, L.zBack + 0.004 * S]
    ], 0.018 * S, 12, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('shield_forearm_strap', armStrapGeo, matLeather)));
    armStrapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.4));
    const buckleMesh = makeMesh('shield_strap_buckle', buckleGeo, matTrim);
    buckleMesh.position.set(padX, 0.044 * S, L.zBack - 0.056 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    // 9. Lower Iron Hanger Ring + Skinned War Pennant Tassel (<= 0.16 m)
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    const hangerRing = makeMesh('shield_hanger_ring', ringGeo, matTrim);
    hangerRing.position.set(0, -L.rShield + 0.004 * S, L.zBack + 0.010 * S);
    animGroup.add(hangerRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.rShield - 0.008 * S, L.zBack + 0.010 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('shield_tassel', [
        [0, 0, 0],
        [0.006 * S, -0.062 * S, -0.008 * S],
        [0.012 * S, -0.125 * S, -0.014 * S]
    ], [0.018 * S, 0.026 * S, 0.009 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-32, 32], z: [-32, 32] } });
    }

    // 10. Hardware Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, bossTopZ + 0.032 * S], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}