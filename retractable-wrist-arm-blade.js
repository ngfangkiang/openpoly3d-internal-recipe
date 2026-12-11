// Asset: retractable_wrist_arm_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Retractable forearm-mounted wrist arm blade with prismatic slide track, dual side fangs,
// sculpted leather-strapped bracer, energy capacitor core, and skinned stealth ribbon.

export const meta = {
    id: 'retractable_wrist_arm_blade',
    name: 'Retractable Wrist Arm Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'retractable_blade', 'energy_core'],
    sceneTags: ['weapon', 'blade', 'assassin', 'wrist_blade', 'gauntlet', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.56, step: 0.04 },
        hasSideClaws: { type: 'boolean', group: 'structure', default: true },
        deployAmount: { type: 'number', group: 'state', default: 1.0, min: 0.15, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Viper Blade', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.44, hasSideClaws: true, deployAmount: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Concealed Stiletto', values: { rarity: 'rare', accentColor: '', bladeLength: 0.32, hasSideClaws: false, deployAmount: 0.25, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Twin-Fang Executioner', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.56, hasSideClaws: true, deployAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Plasma Edge', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.48, hasSideClaws: true, deployAmount: 1.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Assassin Bracer', values: { rarity: 'epic', accentColor: '#FF3B6B', bladeLength: 0.40, hasSideClaws: false, deployAmount: 0.85, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['shadow_assassin_character', 'cyber_throwing_kunai', 'tactical_grappling_bracer', 'stealth_smoke_bomb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.32, 0.56, 0.44);
    const hasSideClaws = options.hasSideClaws !== undefined ? Boolean(options.hasSideClaws) : true;
    const deployAmount = clamp(options.deployAmount, 0.15, 1.0, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, hasSideClaws, deployAmount, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C6D2DE', bracer: '#647080', core: '#2E3440', trim: '#9AA8B8', leather: '#4B3324', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#BCC8DC', bracer: '#463C5E', core: '#222630', trim: '#9B7ED6', leather: '#382834', cloth: '#7A3E9D', glow: '#A371F7' },
        legendary: { blade: '#DCE5EE', bracer: '#3A414A', core: '#252A32', trim: '#D4A24C', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.135 * S,
        rGrip: 0.021 * S,
        bracerYBot: -0.255 * S,
        bracerYTop: 0.032 * S,
        rBracerBot: 0.056 * S,
        rBracerMid: 0.052 * S,
        rBracerTop: 0.048 * S,
        railZ: 0.062 * S,
        railW: 0.084 * S,
        railD: 0.072 * S,
        railYBot: -0.232 * S,
        railYTop: 0.072 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.064 * S,
        bladeWShoulder: 0.076 * S,
        bladeThickX: 0.026 * S,
        retractStroke: Math.min(0.22 * S, bladeLength * 0.56 * S),
        bladeMountY: 0.058 * S,
        bladeZ: 0.064 * S,
        rRivet: 0.0082 * S,
        rCore: 0.021 * S
    });

    const matBlade = makeMat('mat_wb_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBracer = makeMat('mat_wb_bracer', 'primary_surface', { color: pal.bracer, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines' });
    const matCore = makeMat('mat_wb_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matTrim = makeMat('mat_wb_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_wb_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_wb_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wb_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wb_blade) matByName.mat_wb_blade.color.set(p.blade);
        if (matByName.mat_wb_bracer) matByName.mat_wb_bracer.color.set(p.bracer);
        if (matByName.mat_wb_trim) matByName.mat_wb_trim.color.set(p.trim);
        if (matByName.mat_wb_cloth) matByName.mat_wb_cloth.color.set(p.cloth);
        if (matByName.mat_wb_gem) {
            matByName.mat_wb_gem.color.set(g);
            setDayEmissive(matByName.mat_wb_gem, g, 0.35);
            setNightEmissive(matByName.mat_wb_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'wrist_palm_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const sleeveGeo = makeLatheProfile([
        [0, L.bracerYBot],
        [L.rBracerBot * 0.92, L.bracerYBot],
        [L.rBracerBot, L.bracerYBot + 0.03 * S],
        [L.rBracerMid * 1.04, -0.14 * S],
        [L.rBracerMid, -0.05 * S],
        [L.rBracerTop, L.bracerYTop - 0.015 * S],
        [L.rBracerTop * 0.88, L.bracerYTop],
        [0, L.bracerYTop]
    ], 16, [1.08, 1.0, 0.96]);
    const bracerSleeve = markNamedPart(makeMesh('bracer_leather_sleeve', sleeveGeo, matLeather));
    animGroup.add(bracerSleeve);
    sleeveGeo.dispose();

    const ventralGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.245 * S, 0.034 * S, 0.012 * S, 2, 2.45, 0.92), 0.12);
    const ventralPlate = markNamedPart(makeMesh('bracer_ventral_plate', ventralGeo, matBracer));
    ventralPlate.position.set(0, -0.115 * S, -0.044 * S);
    animGroup.add(ventralPlate);
    ventralGeo.dispose();

    const strapYs = [-0.205 * S, -0.112 * S, -0.022 * S];
    for (const [idx, sy] of strapYs.entries()) {
        const bandGeo = makeRoundedBox(0.126 * S, 0.026 * S, 0.116 * S, 0.010 * S, 2, 2.35);
        const band = makeMesh(`bracer_strap_${idx + 1}`, bandGeo, matCore);
        band.position.set(0, sy, -0.002 * S);
        animGroup.add(band);
        bandGeo.dispose();

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.034 * S, 0.006 * S, 2, 2.4), 0.12);
        const buckle = makeMesh(`bracer_buckle_${idx + 1}`, buckleGeo, matTrim);
        buckle.position.set(-0.062 * S, sy, -0.006 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const keeperGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.4);
        const keeper = makeMesh(`bracer_keeper_${idx + 1}`, keeperGeo, matTrim);
        keeper.position.set(0.061 * S, sy, -0.006 * S);
        animGroup.add(keeper);
        keeperGeo.dispose();
    }

    const rearCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, -0.012 * S], [0.064 * S, -0.012 * S], [0.088 * S, -0.052 * S],
        [0.032 * S, -0.072 * S], [-0.044 * S, -0.046 * S]
    ], 0.094 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.13);
    const rearCap = markNamedPart(makeMesh('bracer_elbow_cap', rearCapGeo, matBracer));
    rearCap.position.set(0, L.bracerYBot + 0.014 * S, 0.008 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const railLen = L.railYTop - L.railYBot;
    const railMidY = (L.railYTop + L.railYBot) * 0.5;
    const railCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, railLen, L.railD, 0.012 * S, 2, 2.5), 0.12);
    const railCore = markNamedPart(makeMesh('rail_chassis_core', railCoreGeo, matCore));
    railCore.position.set(0, railMidY, L.railZ);
    animGroup.add(railCore);
    railCoreGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.018 * S, L.railYBot - 0.008 * S],
        [0.098 * S, L.railYBot + 0.018 * S],
        [0.112 * S, -0.095 * S],
        [0.104 * S, 0.032 * S],
        [0.082 * S, L.railYTop + 0.006 * S],
        [0.022 * S, L.railYTop - 0.008 * S]
    ], L.railW * 1.12, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const railShroud = markNamedPart(makeMesh('rail_armor_shroud', shroudGeo, matBracer));
    animGroup.add(railShroud);
    shroudGeo.dispose();

    const recessGeo = makeRecessedPanel(L.railW * 0.68, railLen * 0.66, 0.024 * S, 0.010 * S, 0.014 * S, 0.004 * S, { face: '+z' });
    const railRecess = markNamedPart(makeMesh('rail_dorsal_track', recessGeo, matCore));
    railRecess.position.set(0, railMidY - 0.008 * S, 0.106 * S);
    animGroup.add(railRecess);
    recessGeo.dispose();

    const conduitGeo = makeRoundedBox(0.016 * S, railLen * 0.52, 0.012 * S, 0.004 * S, 2, 2.4);
    const railConduit = makeMesh('rail_energy_conduit', conduitGeo, matGem, false);
    railConduit.position.set(0, railMidY - 0.008 * S, 0.109 * S);
    animGroup.add(railConduit);
    conduitGeo.dispose();

    const gateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.024 * S], [0.118 * S, -0.020 * S], [0.128 * S, 0.018 * S],
        [0.092 * S, 0.044 * S], [0.018 * S, 0.038 * S], [-0.018 * S, 0.012 * S]
    ], L.railW * 1.38, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const emitterGate = markNamedPart(makeMesh('blade_emitter_gate', gateGeo, matTrim));
    emitterGate.position.set(0, L.railYTop - 0.004 * S, 0);
    animGroup.add(emitterGate);
    gateGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const rearAnchor = makeMesh(`tension_block_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.032 * S, 0.006 * S, 2, 2.4), 0.12), matTrim);
        rearAnchor.position.set(sx * (L.railW * 0.58), L.railYBot + 0.036 * S, L.railZ + 0.006 * S);
        animGroup.add(rearAnchor);

        makeStrutBetween(`tension_rod_${sx > 0 ? 'l' : 'r'}`, [sx * (L.railW * 0.58), L.railYBot + 0.042 * S, L.railZ + 0.008 * S], [sx * (L.railW * 0.58), L.railYTop - 0.012 * S, L.railZ + 0.012 * S], [0.008 * S, 0.007 * S], matBlade, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });

        for (const ry of [-0.155 * S, -0.045 * S, 0.068 * S]) {
            const riv = makeMesh(`shroud_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round(ry * 1000)}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.railW * 0.56), ry, L.railZ + 0.024 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const decalMat = makeCanvasDecal('mat_wb_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.48);
        ctx2d.lineTo(w * 0.5, h * 0.66);
        ctx2d.lineTo(w * 0.22, h * 0.48);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.blade;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.86, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.28 });
    mountSurfaceDecal('bracer_side_crest', railShroud, decalMat, [0.056 * S, 0.056 * S], { face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.02 * S], parent: animGroup });

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.15, 0.007 * S, 8, 16);
    const coreBezel = makeMesh('core_capacitor_bezel', bezelGeo, matTrim);
    coreBezel.position.set(0, L.railYTop - 0.012 * S, 0.118 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.railYTop - 0.012 * S, 0.118 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    corePivot.add(makeMesh('wrist_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bladeSlidePivot = markNamedPart(mountPivotAtLocal('blade_slide_pivot', animGroup, [0, L.bladeMountY, L.bladeZ], {
        role: 'blade_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-L.retractStroke, 0] }, defaultOpenRatio: 1.0 - deployAmount
    }));
    const slideOffsetY = -(1.0 - deployAmount) * L.retractStroke;
    const bladeSlideOffset = makeOffsetGroup(bladeSlidePivot, 'blade_slide_offset', [0, 0, 0], [0, slideOffsetY, 0]);

    const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.95, 0.072 * S, L.bladeWBase * 1.14, 0.008 * S, 2, 2.5), 0.12);
    const carriage = markNamedPart(makeMesh('blade_slide_carriage', carriageGeo, matCore));
    carriage.position.set(0, -0.012 * S, 0);
    bladeSlideOffset.add(carriage);
    carriageGeo.dispose();

    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore, name: 'hero_wrist_blade'
    });
    bladeSlideOffset.add(markNamedPart(bladeRes.group));

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.42, 0.01 * S], [-L.bladeWBase * 0.18, 0.01 * S],
        [-L.bladeWBase * 0.14, L.bladeLen * 0.54], [-L.bladeWBase * 0.36, L.bladeLen * 0.48],
        [-L.bladeWBase * 0.48, L.bladeLen * 0.24]
    ], L.bladeThickX * 1.24, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const bladeSpine = makeMesh('blade_serrated_spine', spineGeo, matCore);
    bladeSlideOffset.add(bladeSpine);
    spineGeo.dispose();

    if (hasSideClaws) {
        const clawLen = L.bladeLen * 0.56;
        const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, 0], [0.022 * S, 0], [0.032 * S, clawLen * 0.52],
            [0.008 * S, clawLen], [-0.014 * S, clawLen * 0.72]
        ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.084 * S, 0.056 * S, 0.008 * S, 2, 2.45), 0.12);
            const pod = markNamedPart(makeMesh(`side_claw_housing_${sideTag}`, podGeo, matBracer));
            pod.position.set(sx * (L.railW * 0.68), L.railYTop - 0.008 * S, L.railZ + 0.004 * S);
            animGroup.add(pod);
            podGeo.dispose();

            const fang = markNamedPart(makeMesh(`side_claw_blade_${sideTag}`, clawGeo, matBlade));
            fang.position.set(sx * (L.railW * 0.66), 0.008 * S, 0.004 * S);
            fang.rotation.z = -sx * 0.08;
            bladeSlideOffset.add(fang);
        }
        clawGeo.dispose();
    }

    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const tailRing = makeMesh('bracer_ribbon_ring', ringGeo, matTrim);
    tailRing.position.set(0, L.bracerYBot - 0.048 * S, 0.036 * S);
    animGroup.add(tailRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.bracerYBot - 0.054 * S, 0.036 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('bracer_stealth_ribbon', [
        [0, 0, 0], [0.008 * S, -0.058 * S, -0.010 * S], [0.014 * S, -0.125 * S, -0.018 * S]
    ], [0.014 * S, 0.020 * S, 0.007 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', bladeSlideOffset, [0, bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wrist_bracer', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(bladeSlideOffset, { name: 'col_retractable_blade', type: 'box', parentNode: bladeSlideOffset, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}