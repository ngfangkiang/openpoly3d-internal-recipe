// Asset: flanged_steel_mace | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Chunky Steel Flanged Mace with Crown Core & Skinned Pommel Tassel

export const meta = {
    id: 'flanged_steel_mace',
    name: 'Flanged Steel Mace',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'armor_piercing', 'energy_core'],
    sceneTags: ['weapon', 'mace', 'flanged_mace', 'steel', 'paladin', 'knight', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.52, min: 0.36, max: 0.70, step: 0.06 },
        flangeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crusader Flanged Mace',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.52, flangeCount: 6, hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Iron Mace',
            values: { rarity: 'rare', accentColor: '', shaftLength: 0.36, flangeCount: 4, hasPommelTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Templar Maul',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.70, flangeCount: 8, hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Runeforged Nightmace',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.56, flangeCount: 6, hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gothic Octa-Flange',
            values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.44, flangeCount: 8, hasPommelTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['aegis_kite_shield', 'war_hammer_paladin', 'iron_tower_buckler', 'crusader_greathelm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.36, 0.70, 0.52);
    const rawFlanges = clampInt(options.flangeCount, 4, 8, 6);
    const flangeCount = rawFlanges % 2 === 0 ? rawFlanges : rawFlanges + 1;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, flangeCount, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B8C4D0', trim: '#8E99A8', iron: '#3A414A', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { steel: '#AEB9CC', trim: '#6B588C', iron: '#2A2F3B', grip: '#3C2836', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { steel: '#CFD9E3', trim: '#D4A24C', iron: '#323842', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.25 * S;
    const shaftLen = shaftLength * S;
    const headH = 0.25 * S;
    const crownH = 0.088 * S;
    const spireH = 0.115 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.025 * S,
        shaftLen,
        rShaftBot: 0.021 * S,
        rShaftTop: 0.029 * S,
        rCollar: 0.056 * S,
        headH,
        rCore: 0.044 * S,
        rCrown: 0.058 * S,
        flangeReach: 0.138 * S,
        flangeThick: 0.022 * S,
        flangeCount,
        crownH,
        spireH,
        rRivet: 0.0095 * S
    });

    const matSteel = makeMat('mat_mace_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_mace_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_mace_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_mace_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_mace_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_mace_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mace_steel) matByName.mat_mace_steel.color.set(p.steel);
        if (matByName.mat_mace_trim) matByName.mat_mace_trim.color.set(p.trim);
        if (matByName.mat_mace_iron) matByName.mat_mace_iron.color.set(p.iron);
        if (matByName.mat_mace_grip) matByName.mat_mace_grip.color.set(p.grip);
        if (matByName.mat_mace_tassel) matByName.mat_mace_tassel.color.set(p.tassel);
        if (matByName.mat_mace_gem) {
            matByName.mat_mace_gem.color.set(g);
            setDayEmissive(matByName.mat_mace_gem, g, 0.35);
            setNightEmissive(matByName.mat_mace_gem, g, 1.45);
        }
    });

    // Layer 1: Sculpted Leather-Wrapped Ergonomic Grip & Pommel (Centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Layer 2: Flared Handguard Collar & Tapered Steel Haft
    const guardBaseY = gripRes.topY - 0.012 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.18, 0],
        [L.rCollar * 0.92, 0.014 * S],
        [L.rCollar, 0.032 * S],
        [L.rCollar * 0.72, 0.056 * S],
        [L.rShaftBot * 1.35, 0.072 * S],
        [0, 0.072 * S]
    ], 12, null, 35), 0.14);
    const guardMesh = markNamedPart(makeMesh('mace_handguard_collar', guardGeo, matTrim));
    guardMesh.position.set(0, guardBaseY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const riv = makeMesh(`handguard_rivet_${i}`, rivetGeo, matSteel);
        riv.position.set(Math.cos(ang) * L.rCollar * 0.94, guardBaseY + 0.030 * S, Math.sin(ang) * L.rCollar * 0.94);
        animGroup.add(riv);
    }

    const shaftStartY = guardBaseY + 0.058 * S;
    const shaftEndY = shaftStartY + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 1.06, L.shaftLen * 0.28],
        [L.rShaftBot * 1.18, L.shaftLen * 0.52],
        [L.rShaftTop * 0.96, L.shaftLen * 0.84],
        [L.rShaftTop * 1.12, L.shaftLen],
        [0, L.shaftLen]
    ], 8, null, 30), 0.12);
    const shaftMesh = markNamedPart(makeMesh('mace_steel_shaft', shaftGeo, matIron));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Mid-shaft reinforcement sleeve, brass bands, and asymmetric heraldic badge
    const sleeveY = shaftStartY + L.shaftLen * 0.44;
    const sleeveH = 0.092 * S;
    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -sleeveH * 0.5],
        [L.rShaftBot * 1.38, -sleeveH * 0.5],
        [L.rShaftBot * 1.48, -sleeveH * 0.22],
        [L.rShaftBot * 1.48, sleeveH * 0.22],
        [L.rShaftBot * 1.38, sleeveH * 0.5],
        [0, sleeveH * 0.5]
    ], 8, null, 35), 0.14);
    const sleeveMesh = markNamedPart(makeMesh('shaft_reinforce_sleeve', sleeveGeo, matSteel));
    sleeveMesh.position.set(0, sleeveY, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.011 * S],
        [L.rShaftBot * 1.56, -0.011 * S],
        [L.rShaftBot * 1.64, 0],
        [L.rShaftBot * 1.56, 0.011 * S],
        [0, 0.011 * S]
    ], 12, null, 35);
    for (const [idx, sy] of [-1, 1].entries()) {
        const band = makeMesh(`shaft_trim_band_${idx}`, bandGeo, matTrim);
        band.position.set(0, sleeveY + sy * (sleeveH * 0.46), 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.064 * S, 0.056 * S, 0.007 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('shaft_heraldry_plaque', plaqueGeo, matIron));
    plaqueMesh.position.set(L.rShaftBot * 1.46, sleeveY, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_mace_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(w * 0.43, h * 0.18, w * 0.14, h * 0.64);
        ctx2d.fillRect(w * 0.22, h * 0.36, w * 0.56, h * 0.14);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.43, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('shaft_crest_decal', plaqueMesh, crestMat, [0.044 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 3: Neck Bolster, Inner Core Hub & Gothic Steel Flanges
    const headBaseY = shaftEndY - 0.012 * S;
    const headTopY = headBaseY + L.headH;

    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.058 * S],
        [L.rShaftTop * 1.05, -0.058 * S],
        [L.rShaftTop * 1.38, -0.032 * S],
        [L.rCrown * 0.96, -0.008 * S],
        [L.rCrown * 1.06, 0.014 * S],
        [L.rCore * 1.05, 0.028 * S],
        [0, 0.028 * S]
    ], 12, null, 35), 0.14);
    const neckMesh = markNamedPart(makeMesh('mace_neck_bolster', neckGeo, matTrim));
    neckMesh.position.set(0, headBaseY, 0);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rCore * 0.92, -0.012 * S],
        [L.rCore * 1.08, L.headH * 0.25],
        [L.rCore * 1.15, L.headH * 0.55],
        [L.rCore * 1.02, L.headH * 0.85],
        [L.rCore * 0.88, L.headH + 0.014 * S],
        [0, L.headH + 0.014 * S]
    ], 10, null, 35), 0.12);
    const hubMesh = markNamedPart(makeMesh('mace_head_core', hubGeo, matIron));
    hubMesh.position.set(0, headBaseY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const upperCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rCore * 0.98, -0.018 * S],
        [L.rCrown * 1.04, 0.004 * S],
        [L.rCrown * 0.94, 0.028 * S],
        [L.rCore * 0.86, 0.040 * S],
        [0, 0.040 * S]
    ], 12, null, 35), 0.14);
    const upperCrownMesh = markNamedPart(makeMesh('mace_upper_crown', upperCrownGeo, matTrim));
    upperCrownMesh.position.set(0, headTopY, 0);
    animGroup.add(upperCrownMesh);
    upperCrownGeo.dispose();

    // Sculpted Gothic Flanges (axis: 'x' maps 2D (u, v) -> 3D (z, y))
    const flangePts = [
        [L.rCore * 0.55, 0.004 * S],
        [L.rCore * 1.25, 0.004 * S],
        [L.flangeReach * 0.68, L.headH * 0.14],
        [L.flangeReach * 0.86, L.headH * 0.34],
        [L.flangeReach * 0.76, L.headH * 0.46],
        [L.flangeReach, L.headH * 0.66],
        [L.flangeReach * 0.78, L.headH * 0.86],
        [L.rCore * 1.22, L.headH - 0.004 * S],
        [L.rCore * 0.55, L.headH - 0.004 * S]
    ];
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, L.flangeThick, 0.007 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeThick * 1.38, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.4));

    for (let i = 0; i < L.flangeCount; i++) {
        const ang = (i * Math.PI * 2) / L.flangeCount;
        const flange = makeMesh(`mace_flange_${i}`, flangeGeo, matSteel);
        flange.position.set(0, headBaseY, 0);
        flange.rotation.y = ang;
        animGroup.add(flange);

        const bossR = L.flangeReach * 0.60;
        const boss = makeMesh(`flange_boss_${i}`, bossGeo, matTrim);
        boss.position.set(Math.sin(ang) * bossR, headBaseY + L.headH * 0.60, Math.cos(ang) * bossR);
        boss.rotation.y = ang;
        animGroup.add(boss);

        const midAng = ang + Math.PI / L.flangeCount;
        const lowRiv = makeMesh(`head_rivet_bot_${i}`, rivetGeo, matSteel);
        lowRiv.position.set(Math.sin(midAng) * L.rCrown * 1.02, headBaseY + 0.008 * S, Math.cos(midAng) * L.rCrown * 1.02);
        animGroup.add(lowRiv);

        const topRiv = makeMesh(`head_rivet_top_${i}`, rivetGeo, matSteel);
        topRiv.position.set(Math.sin(midAng) * L.rCrown * 1.00, headTopY + 0.008 * S, Math.cos(midAng) * L.rCrown * 1.00);
        animGroup.add(topRiv);
    }
    flangeGeo.dispose();
    bossGeo.dispose();
    rivetGeo.dispose();

    // Layer 4: Crown Lantern Cage, Rotating Arcane Energy Core & Spire Finial
    const coreY = headTopY + L.crownH * 0.56;
    const spireBaseY = headTopY + L.crownH;
    const tipY = spireBaseY + L.spireH;

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const archPts = [
            [ca * L.rCore * 0.88, headTopY + 0.016 * S, sa * L.rCore * 0.88],
            [ca * L.rCrown * 0.88, coreY, sa * L.rCrown * 0.88],
            [ca * L.rCore * 0.54, spireBaseY + 0.012 * S, sa * L.rCore * 0.54]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.011 * S, 0.010 * S, 0.009 * S], 10, 6, { capEnds: true }), 0.12);
        const arch = makeMesh(`crown_cage_arch_${i}`, archGeo, matIron);
        animGroup.add(arch);
        archGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemRadius = roleProfile.enableEnergyCore ? 0.036 * S : 0.028 * S;
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(gemRadius, 0)));
    corePivot.add(makeMesh('mace_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S],
        [L.rCore * 0.72, -0.010 * S],
        [L.rCore * 0.82, 0.014 * S],
        [L.rCore * 0.54, 0.034 * S],
        [L.rCore * 0.34, L.spireH * 0.56],
        [0.006 * S, L.spireH - 0.006 * S],
        [0, L.spireH]
    ], 6, null, 28), 0.18);
    const spireMesh = markNamedPart(makeMesh('mace_spire_finial', spireGeo, matSteel));
    spireMesh.position.set(0, spireBaseY, 0);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    // Layer 5: Optional Skinned Pommel Tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.021 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('mace_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('mace_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.010 * S],
            [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_mace_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}