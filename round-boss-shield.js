// Asset: round_boss_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center
// Primary: beveled wood disc + lathe iron rim & domed umbo boss | Back: grip bar, battens, arm pad & strap

export const meta = {
    id: 'round_boss_shield',
    name: 'Round Boss Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'block_deflect', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'round_shield', 'boss_shield', 'viking', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldRadius: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.03 },
        bossDepth: { type: 'number', group: 'proportion', default: 0.13, min: 0.09, max: 0.18, step: 0.015 },
        hasRimSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Valkyrie Boss Shield', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.42, bossDepth: 0.13, hasRimSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Iron Buckler', values: { rarity: 'rare', accentColor: '', shieldRadius: 0.34, bossDepth: 0.09, hasRimSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Jarl War Aegis', values: { rarity: 'legendary', accentColor: '', shieldRadius: 0.52, bossDepth: 0.18, hasRimSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforge Nightshield', values: { rarity: 'epic', accentColor: '#00E5FF', shieldRadius: 0.45, bossDepth: 0.145, hasRimSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Targe', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldRadius: 0.42, bossDepth: 0.16, hasRimSpikes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['viking_battle_axe', 'nordic_horned_helm', 'golden_aegis_greatsword', 'wooden_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldRadius = clamp(options.shieldRadius, 0.34, 0.52, 0.42);
    const bossDepth = clamp(options.bossDepth, 0.09, 0.18, 0.13);
    const hasRimSpikes = options.hasRimSpikes !== undefined ? Boolean(options.hasRimSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldRadius, bossDepth, hasRimSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#7D5434', steel: '#A8B6C4', brass: '#B68C48', iron: '#3B424D', leather: '#523420', paint: '#2F6FD6', glow: '#38BDF8' },
        epic: { wood: '#5E3D30', steel: '#9BA8BC', brass: '#8E6CB8', iron: '#2A2E3A', leather: '#432B2E', paint: '#6F42C1', glow: '#A371F7' },
        legendary: { wood: '#8B5A32', steel: '#C2CDD8', brass: '#D4A24C', iron: '#383E48', leather: '#5A3A22', paint: '#B83342', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyThick = 0.048 * S;
    const bodyBackZ = 0.042 * S;
    const bodyCenterZ = bodyBackZ + bodyThick * 0.5;
    const bodyFrontZ = bodyBackZ + bodyThick;
    const rShield = shieldRadius * S;
    const bossD = bossDepth * S;
    const rBoss = rShield * 0.30;
    const rFlange = rShield * 0.37;
    const bossTipZ = bodyFrontZ + bossD;

    const L = strictLayout({
        S,
        rShield,
        bodyThick,
        bodyBackZ,
        bodyCenterZ,
        bodyFrontZ,
        bossD,
        rBoss,
        rFlange,
        bossTipZ,
        rGrip: 0.021 * S,
        gripHalfH: 0.112 * S,
        rimThick: 0.026 * S,
        hasRimSpikes
    });

    const matWood = makeMat('mat_shield_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_shield_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_shield_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_wood) matByName.mat_shield_wood.color.set(p.wood);
        if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
        if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
        if (matByName.mat_shield_iron) matByName.mat_shield_iron.color.set(p.iron);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.35);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    // 1. Primary Wooden Round Shield Disc (+Z face)
    const discSeg = lodSeg(28, 16);
    const discPts = [];
    for (let i = 0; i < discSeg; i++) {
        const a = (i / discSeg) * Math.PI * 2;
        discPts.push([Math.cos(a) * L.rShield, Math.sin(a) * L.rShield]);
    }
    const discGeo = makeBeveledExtrude(discPts, L.bodyThick, 0.008 * S, { axis: 'z', bevelSegments: 2 });
    const bodyDisc = markNamedPart(makeMesh('shield_body_disc', discGeo, matWood));
    bodyDisc.position.set(0, 0, L.bodyCenterZ);
    animGroup.add(bodyDisc);
    discGeo.dispose();

    // 2. Heavy Chunky Metal Rim Band (Closed Watertight Lathe Wrapping Outer Edge)
    const rOuter = L.rShield + L.rimThick;
    const rInnerLip = L.rShield - 0.024 * S;
    const rimBack = -L.bodyThick * 0.5 - 0.008 * S;
    const rimFront = L.bodyThick * 0.5 + 0.012 * S;
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rInnerLip, rimBack + 0.006 * S],
        [L.rShield + 0.008 * S, rimBack],
        [rOuter, rimBack + 0.012 * S],
        [rOuter + 0.005 * S, 0],
        [rOuter, rimFront - 0.010 * S],
        [L.rShield + 0.006 * S, rimFront],
        [rInnerLip, rimFront - 0.004 * S],
        [rInnerLip, rimBack + 0.006 * S]
    ], lodSeg(32, 18)), 0.14);
    const rimBand = markNamedPart(makeMesh('shield_rim_band', rimGeo, matSteel));
    rimBand.rotation.x = Math.PI * 0.5;
    rimBand.position.set(0, 0, L.bodyCenterZ);
    animGroup.add(rimBand);
    rimGeo.dispose();

    // 3. Central Boss Flange & Sculpted Metal Umbo Dome (+Z)
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rFlange, -0.008 * S],
        [L.rFlange, 0.012 * S],
        [L.rFlange - 0.012 * S, 0.022 * S],
        [L.rBoss + 0.006 * S, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(24, 14)), 0.14);
    const bossFlange = markNamedPart(makeMesh('shield_boss_flange', flangeGeo, matBrass));
    bossFlange.rotation.x = Math.PI * 0.5;
    bossFlange.position.set(0, 0, L.bodyFrontZ);
    animGroup.add(bossFlange);
    flangeGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss, 0],
        [L.rBoss * 0.96, L.bossD * 0.24],
        [L.rBoss * 0.80, L.bossD * 0.58],
        [L.rBoss * 0.52, L.bossD * 0.84],
        [L.rBoss * 0.26, L.bossD * 0.96],
        [0, L.bossD]
    ], lodSeg(24, 14)), 0.16);
    const bossDome = markNamedPart(makeMesh('shield_boss_dome', bossGeo, matSteel));
    bossDome.rotation.x = Math.PI * 0.5;
    bossDome.position.set(0, 0, L.bodyFrontZ);
    animGroup.add(bossDome);
    bossGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S],
        [0.044 * S, -0.010 * S],
        [0.046 * S, 0.010 * S],
        [0.036 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 12), 0.12);
    const coreBezel = markNamedPart(makeMesh('shield_core_bezel', bezelGeo, matBrass));
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, 0, L.bossTipZ - 0.008 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    // 4. Energy Core Gem under core_pivot (role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bossTipZ + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)), 0.14);
    const coreGem = makeMesh('shield_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(1.0, 1.0, 0.72);
    corePivot.add(coreGem);
    gemGeo.dispose();

    // 5. Four Diagonal Reinforcing Straps & Brass Rim Clamps (Leaves Top/Bottom Quadrants Clean for Decals)
    const strapLen = L.rShield - L.rFlange + 0.028 * S;
    const strapMidR = (L.rFlange + L.rShield) * 0.5 - 0.004 * S;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.046 * S, 0.022 * S, 0.006 * S, 2, 2.45), 0.12);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.068 * S, L.bodyThick + 0.032 * S, 0.009 * S, 2, 2.45), 0.14);
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);

        const strap = makeMesh(`shield_front_strap_${i}`, strapGeo, matIron);
        strap.position.set(ca * strapMidR, sa * strapMidR, L.bodyFrontZ + 0.005 * S);
        strap.rotation.z = ang;
        animGroup.add(strap);

        const clampMesh = makeMesh(`shield_rim_clamp_${i}`, clampGeo, matBrass);
        clampMesh.position.set(ca * (L.rShield + 0.006 * S), sa * (L.rShield + 0.006 * S), L.bodyCenterZ + 0.002 * S);
        clampMesh.rotation.z = ang;
        animGroup.add(clampMesh);

        for (const rFrac of [0.56, 0.80]) {
            const riv = makeMesh(`shield_strap_rivet_${i}_${rFrac > 0.7 ? 'o' : 'i'}`, rivetGeo, matBrass);
            riv.position.set(ca * (L.rShield * rFrac), sa * (L.rShield * rFrac), L.bodyFrontZ + 0.016 * S);
            animGroup.add(riv);
        }
    }
    strapGeo.dispose();
    clampGeo.dispose();

    // 6. Boss Flange Rivets & Localized Night Rune Studs
    const runeGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rPos = L.rFlange - 0.016 * S;
        const isRune = roleProfile.enableEnergyCore && (i % 2 === 0);
        const stud = makeMesh(isRune ? `shield_boss_rune_${i}` : `shield_boss_rivet_${i}`, isRune ? runeGeo : rivetGeo, isRune ? matGem : matSteel, !isRune);
        stud.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, L.bodyFrontZ + 0.021 * S);
        animGroup.add(stud);
    }
    runeGeo.dispose();

    // 7. Asymmetric Heraldic Rim Crest (Upper-Left Focal Accent)
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.022 * S], [0.036 * S, -0.022 * S],
        [0.048 * S, 0.016 * S], [0, 0.042 * S], [-0.048 * S, 0.016 * S]
    ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const rimCrest = markNamedPart(makeMesh('shield_asymmetric_crest', crestGeo, matBrass));
    const crestAng = Math.PI * 0.68;
    rimCrest.position.set(Math.cos(crestAng) * (L.rShield + 0.008 * S), Math.sin(crestAng) * (L.rShield + 0.008 * S), L.bodyFrontZ + 0.010 * S);
    rimCrest.rotation.z = crestAng - Math.PI * 0.5;
    animGroup.add(rimCrest);
    crestGeo.dispose();

    // 8. Structure Knob: Rim Spikes & Chevron Cleats
    if (L.hasRimSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S],
            [0.024 * S, -0.012 * S],
            [0.026 * S, 0.008 * S],
            [0.017 * S, 0.022 * S],
            [0.007 * S, 0.056 * S],
            [0, 0.068 * S]
        ], 8), 0.16);
        const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, L.bodyThick + 0.028 * S, 0.007 * S, 2, 2.45), 0.12);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const spike = makeMesh(`shield_rim_spike_${i}`, spikeGeo, matSteel);
            spike.position.set(ca * (rOuter - 0.004 * S), sa * (rOuter - 0.004 * S), L.bodyCenterZ);
            spike.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(spike);

            if (i % 2 === 0) {
                const cleat = makeMesh(`shield_rim_cleat_${i}`, cleatGeo, matIron);
                cleat.position.set(ca * (L.rShield + 0.004 * S), sa * (L.rShield + 0.004 * S), L.bodyCenterZ + 0.002 * S);
                cleat.rotation.z = ang;
                animGroup.add(cleat);
            }
        }
        spikeGeo.dispose();
        cleatGeo.dispose();
    }

    // 9. Circular Heraldic Rune Decals on Unobstructed Top & Bottom +Z Wood Quadrants
    const heraldryMat = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.paint;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.20);
        ctx2d.lineTo(cx, h * 0.80);
        ctx2d.moveTo(cx - w * 0.16, h * 0.34);
        ctx2d.lineTo(cx, h * 0.20);
        ctx2d.lineTo(cx + w * 0.16, h * 0.34);
        ctx2d.moveTo(cx - w * 0.15, h * 0.56);
        ctx2d.lineTo(cx + w * 0.15, h * 0.42);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.14 });

    const decalDiam = L.rShield * 0.30;
    const decalOffset = L.rShield * 0.64;
    mountSurfaceDecal('shield_crest_decal_top', bodyDisc, heraldryMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, decalOffset], parent: animGroup
    });
    mountSurfaceDecal('shield_crest_decal_bot', bodyDisc, heraldryMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -decalOffset], parent: animGroup
    });

    // 10. Back (-Z) Structural Battens, Boss Backing Plate, Ergonomic Center Grip & Forearm Rigging
    const backPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBoss * 0.92, 0],
        [L.rBoss * 0.96, 0.012 * S],
        [L.rBoss * 0.82, 0.018 * S],
        [0, 0.018 * S]
    ], lodSeg(20, 12)), 0.10);
    const backPlate = markNamedPart(makeMesh('shield_rear_boss_plate', backPlateGeo, matIron));
    backPlate.rotation.x = -Math.PI * 0.5;
    backPlate.position.set(0, 0, L.bodyBackZ + 0.008 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const battenW = L.rShield * 1.54;
    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(battenW, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.45), 0.10);
    for (const sy of [-1, 1]) {
        const by = sy * L.rShield * 0.44;
        const batten = markNamedPart(makeMesh(`shield_rear_batten_${sy > 0 ? 'top' : 'bot'}`, battenGeo, matIron));
        batten.position.set(0, by, L.bodyBackZ - 0.005 * S);
        animGroup.add(batten);
        for (const sx of [-0.54, 0.54]) {
            const rRiv = makeMesh(`shield_rear_rivet_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rRiv.position.set(sx * L.rShield, by, L.bodyBackZ - 0.016 * S);
            animGroup.add(rRiv);
        }
    }
    battenGeo.dispose();

    // Ergonomic Vertical Center Grip Bar Strictly Centered at [0, 0, 0]
    const gripGeo = makeLatheProfile([
        [0, -L.gripHalfH],
        [L.rGrip * 1.18, -L.gripHalfH],
        [L.rGrip * 1.06, -L.gripHalfH * 0.72],
        [L.rGrip, 0],
        [L.rGrip * 1.06, L.gripHalfH * 0.72],
        [L.rGrip * 1.18, L.gripHalfH],
        [0, L.gripHalfH]
    ], 14);
    const gripBar = markNamedPart(makeMesh('shield_grip_bar', gripGeo, matIron));
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip, -L.gripHalfH * 0.80, L.gripHalfH * 0.80, {
        turns: 5.5, thickness: 0.005 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('shield_grip_wrap', wrapGeo, matLeather));
    gripWrap.position.set(0, 0, 0);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    // Sculpted Iron Grip Brackets Anchoring [0, ±gripHalfH, 0] Forward into Rear Wood & Battens
    for (const sy of [-1, 1]) {
        const bracketGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, sy * (L.gripHalfH - 0.008 * S), 0],
            [0, sy * (L.gripHalfH + 0.028 * S), L.bodyBackZ * 0.56],
            [0, sy * (L.rShield * 0.44), L.bodyBackZ + 0.010 * S]
        ], [0.022 * S, 0.020 * S, 0.024 * S], 10, 8, { profile: 'strap', aspect: 0.45 }), 0.10);
        const bracket = markNamedPart(makeMesh(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, bracketGeo, matIron));
        animGroup.add(bracket);
        bracketGeo.dispose();
    }

    // Rear Quilted Leather Forearm Cushion + Curved Leather Arm Strap & Brass Buckle (-X Side)
    const armX = -L.rShield * 0.42;
    const padGeo = makeRoundedBox(0.115 * S, 0.165 * S, 0.032 * S, 0.012 * S, 2, 2.55);
    const armPad = markNamedPart(makeMesh('shield_arm_pad', padGeo, matLeather));
    armPad.position.set(armX, 0, L.bodyBackZ - 0.008 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const armStrapGeo = makeTaperedTube([
        [armX, -0.088 * S, L.bodyBackZ + 0.008 * S],
        [armX, -0.072 * S, -0.028 * S],
        [armX, 0, -0.056 * S],
        [armX, 0.072 * S, -0.028 * S],
        [armX, 0.088 * S, L.bodyBackZ + 0.008 * S]
    ], [0.018 * S, 0.020 * S, 0.020 * S, 0.020 * S, 0.018 * S], 14, 8, { profile: 'strap', aspect: 0.35, normalHint: [1, 0, 0] });
    const armStrap = markNamedPart(makeMesh('shield_forearm_strap', armStrapGeo, matLeather));
    animGroup.add(armStrap);
    armStrapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.12);
    const buckle = markNamedPart(makeMesh('shield_strap_buckle', buckleGeo, matBrass));
    buckle.position.set(armX, 0.036 * S, -0.048 * S);
    buckle.rotation.x = 0.38;
    animGroup.add(buckle);
    buckleGeo.dispose();

    rivetGeo.dispose();

    // 11. Short Skinned Leather Lanyard Tassel Attached to Lower Grip Ring
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const gripRing = makeMesh('shield_grip_ring', ringGeo, matBrass);
    gripRing.position.set(0, -L.gripHalfH - 0.014 * S, 0);
    animGroup.add(gripRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.gripHalfH - 0.022 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('shield_wrist_lanyard', [
        [0, 0, 0], [0.006 * S, -0.062 * S, -0.012 * S], [0.012 * S, -0.130 * S, -0.020 * S]
    ], [0.013 * S, 0.018 * S, 0.007 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 12. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.bossTipZ + 0.036 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}