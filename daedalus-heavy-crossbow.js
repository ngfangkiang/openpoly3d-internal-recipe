// Asset: daedalus_heavy_crossbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi heavy siege crossbow with compound recurve limbs, cam pulleys, windlass crank, recessed flight rail, and arcane Daedalus core.
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Muzzle: +Z (zero-obstruction bore corridor)

export const meta = {
    id: 'daedalus_heavy_crossbow',
    name: 'Daedalus Heavy Crossbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_required', 'energy_core', 'mechanical_windlass'],
    sceneTags: ['weapon', 'crossbow', 'arbalest', 'ranged', 'daedalus', 'siege', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.76, max: 1.04, step: 0.04 },
        limbSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.88, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'siege_optic', options: ['iron_sights', 'siege_optic', 'heavy_arbalest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Daedalus Siege Arbalest',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.88, limbSpan: 0.72, attachmentStyle: 'siege_optic', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Carbine Crossbow',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.76, limbSpan: 0.56, attachmentStyle: 'iron_sights', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Titan Arbalest',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 1.04, limbSpan: 0.88, attachmentStyle: 'heavy_arbalest', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Crimson Night Hunter',
            values: { rarity: 'epic', accentColor: '#FF3B6B', barrelLength: 0.92, limbSpan: 0.76, attachmentStyle: 'siege_optic', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arcane Twin-Limb Ballista',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.84, limbSpan: 0.84, attachmentStyle: 'heavy_arbalest', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['steel_quarrel_bolt', 'ranger_bolt_quiver', 'golden_vinyl_ranger', 'aegis_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCogPoints, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.76, 1.04, 0.88);
    const limbSpan = clamp(options.limbSpan, 0.56, 0.88, 0.72);
    const attachmentStyle = pick(options.attachmentStyle, ['iron_sights', 'siege_optic', 'heavy_arbalest'], 'siege_optic');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, limbSpan, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            limb: '#345B8C', brass: '#B69A64', steel: '#B8C6D6', core: '#2C3340',
            wood: '#825535', grip: '#4A3222', string: '#D8CEBC', glow: '#2F81F7'
        },
        epic: {
            limb: '#5E387A', brass: '#C49A52', steel: '#B8C2D4', core: '#262936',
            wood: '#683E28', grip: '#3A2834', string: '#CFC4B4', glow: '#A371F7'
        },
        legendary: {
            limb: '#A82A36', brass: '#D8A248', steel: '#C2CEDB', core: '#2D323C',
            wood: '#7A462B', grip: '#4D301E', string: '#E2D6C0', glow: '#FF3B4E'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasOptic = attachmentStyle === 'siege_optic' || attachmentStyle === 'heavy_arbalest';
    const isHeavyArbalest = attachmentStyle === 'heavy_arbalest';

    const L = strictLayout({
        S,
        rGrip: 0.024 * S,
        gripLen: 0.145 * S,
        receiverW: 0.088 * S,
        receiverH: 0.092 * S,
        receiverY: 0.088 * S,
        receiverRearZ: -0.055 * S,
        receiverFrontZ: (0.20 + (barrelLength - 0.76) * 0.25) * S,
        stockLen: 0.255 * S,
        forendLen: (barrelLength - 0.50) * S,
        railW: 0.068 * S,
        railH: 0.030 * S,
        railTopY: 0.142 * S,
        riserZ: (barrelLength - 0.30) * S,
        muzzleZ: (barrelLength - 0.24) * S,
        halfSpan: limbSpan * 0.5 * S,
        limbSweepZ: 0.175 * S,
        rCam: 0.044 * S,
        rBolt: 0.0085 * S,
        rCore: 0.032 * S,
        rRivet: 0.0085 * S,
        rGauge: 0.025 * S,
        latchRestZ: 0.095 * S,
        drawStroke: 0.115 * S,
        crankZ: -0.020 * S,
        coreY: 0.062 * S,
        hasOptic,
        isHeavyArbalest
    });

    const matLimb = makeMat('mat_cb_limb', 'primary_surface', {
        color: pal.limb, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.52,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_cb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_cb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_cb_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_cb_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_cb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matString = makeMat('mat_cb_string', 'cloth_accent', {
        color: pal.string, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_cb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.65, depthWrite: false
    });
    const matGem = makeMat('mat_cb_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cb_limb) matByName.mat_cb_limb.color.set(p.limb);
        if (matByName.mat_cb_brass) matByName.mat_cb_brass.color.set(p.brass);
        if (matByName.mat_cb_steel) matByName.mat_cb_steel.color.set(p.steel);
        if (matByName.mat_cb_wood) matByName.mat_cb_wood.color.set(p.wood);
        if (matByName.mat_cb_grip) matByName.mat_cb_grip.color.set(p.grip);
        if (matByName.mat_cb_gem) {
            matByName.mat_cb_gem.color.set(g);
            setDayEmissive(matByName.mat_cb_gem, g, 0.35);
            setNightEmissive(matByName.mat_cb_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip strictly centered at [0, 0, 0] + Trigger Assembly
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'cb_pistol_grip'
    });
    gripRes.group.rotation.x = 0.22;
    animGroup.add(markNamedPart(gripRes.group));

    const tGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.012 * S, 0.048 * S], [0.095 * S, 0.048 * S], [0.102 * S, -0.012 * S],
        [0.080 * S, -0.026 * S], [0.018 * S, -0.024 * S], [0.012 * S, -0.010 * S],
        [0.072 * S, -0.010 * S], [0.082 * S, 0.032 * S], [0.012 * S, 0.032 * S]
    ], 0.016 * S, 0.0035 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('cb_trigger_guard', tGuardGeo, matBrass));
    triggerGuard.position.set(0, 0.006 * S, 0);
    animGroup.add(triggerGuard);
    tGuardGeo.dispose();

    const triggerGeo = makeTaperedTube([
        [0, 0.048 * S, 0.056 * S], [0, 0.024 * S, 0.048 * S], [0, 0.004 * S, 0.056 * S]
    ], [0.007 * S, 0.006 * S, 0.004 * S], 10, 6, { profile: 'strap', aspect: 0.55 });
    animGroup.add(makeMesh('cb_trigger', triggerGeo, matSteel));
    triggerGeo.dispose();

    // 2. Sculpted Heavy Buttstock (-Z < 0) + Cheek Rest + Brass Buttplate
    const stockPts = [
        [L.receiverRearZ + 0.015 * S, L.receiverY + 0.034 * S],
        [L.receiverRearZ - 0.050 * S, L.receiverY + 0.032 * S],
        [L.receiverRearZ - L.stockLen + 0.018 * S, L.receiverY + 0.042 * S],
        [L.receiverRearZ - L.stockLen, L.receiverY + 0.022 * S],
        [L.receiverRearZ - L.stockLen - 0.008 * S, L.receiverY - 0.095 * S],
        [L.receiverRearZ - L.stockLen + 0.028 * S, L.receiverY - 0.102 * S],
        [L.receiverRearZ - 0.060 * S, L.receiverY - 0.032 * S],
        [L.receiverRearZ + 0.018 * S, L.receiverY - 0.032 * S]
    ];
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stockPts, 0.058 * S, 0.011 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.10);
    const buttstock = markNamedPart(makeMesh('cb_buttstock', stockGeo, matWood));
    animGroup.add(buttstock);
    stockGeo.dispose();

    const cheekGeo = makeRoundedBox(0.068 * S, 0.030 * S, 0.115 * S, 0.012 * S, 2, 2.4);
    const cheekRest = makeMesh('cb_cheek_rest', cheekGeo, matGrip);
    cheekRest.position.set(0, L.receiverY + 0.046 * S, L.receiverRearZ - L.stockLen * 0.56);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    const buttplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.148 * S, 0.024 * S, 0.009 * S, 2, 2.4), 0.14);
    const buttplate = markNamedPart(makeMesh('cb_buttplate', buttplateGeo, matBrass));
    buttplate.position.set(0, L.receiverY - 0.036 * S, L.receiverRearZ - L.stockLen - 0.008 * S);
    animGroup.add(buttplate);
    buttplateGeo.dispose();

    const slingRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const slingRing = makeMesh('cb_stock_sling_ring', slingRingGeo, matSteel);
    slingRing.position.set(0, L.receiverY - 0.098 * S, L.receiverRearZ - L.stockLen + 0.042 * S);
    slingRing.rotation.y = Math.PI * 0.5;
    animGroup.add(slingRing);
    slingRingGeo.dispose();

    // 3. Main Receiver Core + Side Armor Plates + Crest Decals + Recessed Flight Rail
    const receiverLen = L.receiverFrontZ - L.receiverRearZ;
    const receiverCenterZ = (L.receiverFrontZ + L.receiverRearZ) * 0.5;
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, receiverLen, 0.014 * S, 2, 2.5), 0.14);
    const receiverMesh = markNamedPart(makeMesh('cb_receiver_core', receiverGeo, matCore));
    receiverMesh.position.set(0, L.receiverY, receiverCenterZ);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const crestMat = makeCanvasDecal('mat_cb_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.limb;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.84, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.16, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34 });

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.receiverH * 0.78, receiverLen * 0.72, 0.006 * S, 2, 2.4), 0.14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const plate = makeMesh(`cb_receiver_plate_${tag}`, plateGeo, matBrass);
        plate.position.set(sx * (L.receiverW * 0.5 + 0.004 * S), L.receiverY + 0.002 * S, receiverCenterZ + 0.010 * S);
        animGroup.add(plate);
        mountSurfaceDecal(`cb_crest_${tag}`, plate, crestMat, [0.068 * S, 0.056 * S], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    plateGeo.dispose();

    // Recessed Top Flight Rail (+Y groove for unobstructed bolt travel to muzzleZ)
    const railRearZ = L.receiverRearZ + 0.025 * S;
    const railLen = L.muzzleZ - railRearZ;
    const railCenterZ = (L.muzzleZ + railRearZ) * 0.5;
    const railGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.railW, L.railH, railLen, 0.012 * S, 0.011 * S, 0.004 * S, { upAxis: '+y' }
    ), 0.15);
    const flightRail = markNamedPart(makeMesh('cb_flight_rail', railGeo, matSteel));
    flightRail.position.set(0, L.railTopY - L.railH * 0.5, railCenterZ);
    animGroup.add(flightRail);
    railGeo.dispose();

    // Sculpted Forend / Handguard (+Z in front of receiver, hosts grip_offhand)
    const forendRearZ = L.receiverFrontZ - 0.018 * S;
    const forendFrontZ = L.riserZ + 0.012 * S;
    const forendSpan = Math.max(0.14 * S, forendFrontZ - forendRearZ);
    const forendCenterZ = (forendRearZ + forendFrontZ) * 0.5;
    const forendGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, forendSpan, 0.014 * S, 2, 2.4), 0.12);
    const forendMesh = markNamedPart(makeMesh('cb_forend_handguard', forendGeo, matWood));
    forendMesh.position.set(0, L.receiverY - 0.008 * S, forendCenterZ);
    animGroup.add(forendMesh);
    forendGeo.dispose();

    const underGripGeo = makeRoundedBox(0.058 * S, 0.032 * S, forendSpan * 0.68, 0.010 * S, 2, 2.3);
    const underGrip = makeMesh('cb_forend_grip_pad', underGripGeo, matGrip);
    underGrip.position.set(0, L.receiverY - 0.042 * S, forendCenterZ - 0.010 * S);
    animGroup.add(underGrip);
    underGripGeo.dispose();

    // 4. Sliding Draw Carriage / String Latch (recoil_slide_pivot: prismatic -Z ONLY)
    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.railTopY + 0.004 * S, L.latchRestZ], {
        role: 'bolt_carriage', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));
    const slideOffset = makeOffsetGroup(recoilSlidePivot, 'recoil_slide_offset', [0, 0, 0], [0, 0, 0]);
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 1.06, 0.026 * S, 0.058 * S, 0.007 * S, 2, 2.4), 0.15);
    slideOffset.add(makeMesh('cb_string_latch', latchGeo, matBrass));
    latchGeo.dispose();

    const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.3), 0.14);
    for (const sx of [-1, 1]) {
        const claw = makeMesh(`cb_latch_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matSteel);
        claw.position.set(sx * 0.022 * S, 0.012 * S, 0.016 * S);
        slideOffset.add(claw);
    }
    clawGeo.dispose();

    // 5. Heavy Winged Daedalus Prod Riser + Underslung Foot Stirrup + Arcane Core (core_pivot)
    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.088 * S, 0.082 * S, 0.016 * S, 2, 2.5), 0.16);
    const riserBridge = markNamedPart(makeMesh('cb_prod_riser', riserGeo, matBrass));
    riserBridge.position.set(0, L.receiverY - 0.006 * S, L.riserZ);
    animGroup.add(riserBridge);
    riserGeo.dispose();

    const coreBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.062 * S, 0.054 * S, 0.012 * S, 2, 2.4), 0.14);
    const coreBezel = makeMesh('cb_core_bezel', coreBezelGeo, matCore);
    coreBezel.position.set(0, L.coreY, L.riserZ + 0.018 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.riserZ + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('cb_daedalus_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    // Underslung U-Stirrup strictly below railTopY and <= muzzleZ (zero bore obstruction)
    const stirrupGeo = makeTaperedTube([
        [-0.062 * S, L.receiverY - 0.028 * S, L.riserZ + 0.015 * S],
        [-0.068 * S, L.receiverY - 0.085 * S, L.muzzleZ - 0.008 * S],
        [0, L.receiverY - 0.104 * S, L.muzzleZ - 0.004 * S],
        [0.068 * S, L.receiverY - 0.085 * S, L.muzzleZ - 0.008 * S],
        [0.062 * S, L.receiverY - 0.028 * S, L.riserZ + 0.015 * S]
    ], 0.010 * S, 18, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('cb_foot_stirrup', stirrupGeo, matSteel)));
    stirrupGeo.dispose();

    // 6. Compound Recurve Prod Limbs + Cam Pulleys + Ratchet Cogs + Taut Bowstrings
    const camWheelGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rCam * 0.88, -0.015 * S], [L.rCam, -0.009 * S],
        [L.rCam * 0.78, 0], [L.rCam, 0.009 * S], [L.rCam * 0.88, 0.015 * S], [0, 0.015 * S]
    ], 16);
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rCam * 0.86, L.rCam * 0.62, 0.45), 0.012 * S, 0.0025 * S, { axis: 'y', bevelSegments: 1 }
    ), 0.14);
    const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.072 * S, 0.012 * S, 2, 2.4), 0.14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    const limbTipY = L.railTopY - 0.012 * S;
    const limbTipZ = L.riserZ - L.limbSweepZ;
    const stringLatchY = L.railTopY + 0.005 * S;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pocket = makeMesh(`cb_limb_pocket_${tag}`, pocketGeo, matCore);
        pocket.position.set(sx * 0.095 * S, L.receiverY - 0.004 * S, L.riserZ);
        animGroup.add(pocket);

        // Primary swept recurve prod limb
        const limbPts = [
            [sx * 0.088 * S, L.receiverY - 0.002 * S, L.riserZ + 0.004 * S],
            [sx * (L.halfSpan * 0.42), L.receiverY + 0.010 * S, L.riserZ - L.limbSweepZ * 0.20],
            [sx * (L.halfSpan * 0.76), L.receiverY + 0.024 * S, L.riserZ - L.limbSweepZ * 0.62],
            [sx * L.halfSpan, limbTipY, limbTipZ]
        ];
        const limbGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            limbPts, [0.026 * S, 0.023 * S, 0.019 * S, 0.014 * S], 16, 8,
            { profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0] }
        ), 0.14);
        animGroup.add(markNamedPart(makeMesh(`cb_prod_limb_${tag}`, limbGeo, matLimb)));
        limbGeo.dispose();

        // Heavy Arbalest twin lower stabilizer limb + armored wing shield
        if (L.isHeavyArbalest) {
            const subLimbPts = [
                [sx * 0.088 * S, L.receiverY - 0.036 * S, L.riserZ + 0.002 * S],
                [sx * (L.halfSpan * 0.44), L.receiverY - 0.030 * S, L.riserZ - L.limbSweepZ * 0.26],
                [sx * (L.halfSpan * 0.80), L.receiverY - 0.016 * S, L.riserZ - L.limbSweepZ * 0.66],
                [sx * L.halfSpan, limbTipY - 0.028 * S, limbTipZ]
            ];
            const subLimbGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                subLimbPts, [0.020 * S, 0.017 * S, 0.014 * S, 0.011 * S], 14, 8,
                { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] }
            ), 0.14);
            animGroup.add(makeMesh(`cb_prod_sublimb_${tag}`, subLimbGeo, matCore));
            subLimbGeo.dispose();

            const wingShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, -0.026 * S], [sx * 0.125 * S, -0.018 * S], [sx * 0.145 * S, 0.028 * S],
                [sx * 0.045 * S, 0.042 * S], [0, 0.032 * S]
            ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
            const wingShield = makeMesh(`cb_wing_shield_${tag}`, wingShieldGeo, matBrass);
            wingShield.position.set(sx * 0.092 * S, L.receiverY + 0.004 * S, L.riserZ + 0.032 * S);
            wingShield.rotation.y = sx * 0.24;
            animGroup.add(wingShield);
            wingShieldGeo.dispose();
        }

        // Cam Pulley Wheel + Brass Cog Accent + Axle Pin
        const camGroup = makeGroup(`cb_cam_${tag}`);
        camGroup.position.set(sx * L.halfSpan, limbTipY, limbTipZ);
        const camMesh = makeMesh(`cb_cam_wheel_${tag}`, camWheelGeo, matSteel);
        camGroup.add(camMesh);
        const cogMesh = makeMesh(`cb_cam_cog_${tag}`, cogGeo, matBrass);
        cogMesh.position.set(0, 0.018 * S, 0);
        camGroup.add(cogMesh);
        const camAxle = makeMesh(`cb_cam_axle_${tag}`, rivetGeo, matBrass);
        camAxle.position.set(0, 0.026 * S, 0);
        camGroup.add(camAxle);
        animGroup.add(markNamedPart(camGroup));

        // Taut Bowstring from Cam Pulley to Sliding Latch Carriage
        const strGeo = makeTaperedTube([
            [sx * (L.halfSpan - L.rCam * 0.45), stringLatchY, limbTipZ - 0.008 * S],
            [sx * 0.024 * S, stringLatchY, L.latchRestZ + 0.012 * S]
        ], 0.0042 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`cb_bowstring_${tag}`, strGeo, matString));
        strGeo.dispose();

        // Cross-Cable between cam and opposite riser strut
        const cableMesh = makeStrutBetween(
            `cb_power_cable_${tag}`,
            [sx * (L.halfSpan - L.rCam * 0.25), limbTipY - 0.012 * S, limbTipZ + 0.008 * S],
            [-sx * 0.068 * S, L.receiverY - 0.024 * S, L.riserZ - 0.012 * S],
            0.0032 * S, matCore, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
        );
        cableMesh.castShadow = false;

        // Oversized Domed Rivets on Riser
        const riv = makeMesh(`cb_riser_rivet_${tag}`, rivetGeo, matSteel);
        riv.position.set(sx * 0.072 * S, L.receiverY + 0.036 * S, L.riserZ + 0.022 * S);
        animGroup.add(riv);
    }
    camWheelGeo.dispose();
    cogGeo.dispose();
    pocketGeo.dispose();
    rivetGeo.dispose();

    // 7. Asymmetric Hero Details: Right-Side Windlass Crank (crank_pivot) + Left-Side Tension Gauge Dial
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [
        -L.receiverW * 0.5 - 0.016 * S, L.receiverY - 0.004 * S, L.crankZ
    ], {
        role: 'windlass_crank', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.016 * S], [0.024 * S, -0.016 * S], [0.026 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const crankDrum = makeMesh('cb_windlass_drum', drumGeo, matBrass);
    crankDrum.rotation.z = Math.PI * 0.5;
    crankPivot.add(crankDrum);
    drumGeo.dispose();

    const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.068 * S, 0.018 * S, 0.004 * S, 2, 2.3), 0.14);
    const crankArm = makeMesh('cb_crank_arm', crankArmGeo, matSteel);
    crankArm.position.set(-0.016 * S, -0.026 * S, 0);
    crankPivot.add(crankArm);
    crankArmGeo.dispose();

    const crankKnobGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0.002 * S], [0.013 * S, 0.018 * S], [0.010 * S, 0.036 * S], [0, 0.038 * S]
    ], 12);
    const crankKnob = makeMesh('cb_crank_knob', crankKnobGeo, matWood);
    crankKnob.position.set(-0.016 * S, -0.052 * S, 0);
    crankKnob.rotation.z = Math.PI * 0.5;
    crankPivot.add(crankKnob);
    crankKnobGeo.dispose();

    // Left-side (+X) Circular Tension Gauge Housing + Clipped Circular Dial Decal
    const gaugeGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rGauge, -0.012 * S], [L.rGauge * 1.06, 0.004 * S],
        [L.rGauge * 0.96, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const gaugeHousing = markNamedPart(makeMesh('cb_tension_gauge', gaugeGeo, matBrass));
    gaugeHousing.position.set(L.receiverW * 0.5 + 0.014 * S, L.receiverY - 0.002 * S, L.crankZ);
    gaugeHousing.rotation.z = -Math.PI * 0.5;
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    const gaugeDialMat = makeCanvasDecal('mat_cb_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.15 });
    mountSurfaceDecal('cb_gauge_dial_face', gaugeHousing, gaugeDialMat, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Structure Knob: Sights / Siege Prism Optic + Loaded Quarrel Bolt + Side Quiver
    if (L.hasOptic) {
        const bridgeY = L.railTopY + 0.056 * S;
        const opticCenterZ = receiverCenterZ + 0.025 * S;
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.044 * S, 0], [-0.044 * S, 0.058 * S], [-0.028 * S, 0.072 * S],
            [0.028 * S, 0.072 * S], [0.044 * S, 0.058 * S], [0.044 * S, 0],
            [0.032 * S, 0], [0.032 * S, 0.048 * S], [0.020 * S, 0.058 * S],
            [-0.020 * S, 0.058 * S], [-0.032 * S, 0.048 * S], [-0.032 * S, 0]
        ], 0.115 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const opticBridge = markNamedPart(makeMesh('cb_optic_bridge', archGeo, matCore));
        opticBridge.position.set(0, L.railTopY - 0.006 * S, opticCenterZ);
        animGroup.add(opticBridge);
        archGeo.dispose();

        const scopeTubeGeo = makeLatheProfile([
            [0, -0.092 * S], [0.024 * S, -0.092 * S], [0.026 * S, -0.068 * S],
            [0.019 * S, -0.054 * S], [0.019 * S, 0.046 * S], [0.028 * S, 0.066 * S],
            [0.028 * S, 0.094 * S], [0, 0.094 * S]
        ], 16);
        const scopeTube = markNamedPart(makeMesh('cb_siege_optic_tube', scopeTubeGeo, matBrass));
        scopeTube.position.set(0, bridgeY + 0.032 * S, opticCenterZ);
        scopeTube.rotation.x = Math.PI * 0.5;
        animGroup.add(scopeTube);
        scopeTubeGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, -0.004 * S], [0.022 * S, -0.004 * S], [0.022 * S, 0.004 * S], [0, 0.004 * S]
        ], 14);
        const frontLens = makeMesh('cb_optic_lens_front', lensGeo, matGlass, false);
        frontLens.position.set(0, bridgeY + 0.032 * S, opticCenterZ + 0.094 * S);
        frontLens.rotation.x = Math.PI * 0.5;
        animGroup.add(frontLens);
        const rearLens = makeMesh('cb_optic_lens_rear', lensGeo, matGlass, false);
        rearLens.position.set(0, bridgeY + 0.032 * S, opticCenterZ - 0.092 * S);
        rearLens.rotation.x = Math.PI * 0.5;
        animGroup.add(rearLens);
        lensGeo.dispose();

        // Loaded Heavy Quarrel Bolt sitting cleanly inside flight rail (tip <= muzzleZ)
        const boltStartZ = L.latchRestZ + 0.018 * S;
        const boltTipZ = L.muzzleZ - 0.008 * S;
        const boltY = L.railTopY + 0.009 * S;
        const boltShaftGeo = makeTaperedTube([
            [0, boltY, boltStartZ], [0, boltY, boltTipZ - 0.065 * S]
        ], L.rBolt, 8, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('cb_loaded_bolt_shaft', boltShaftGeo, matWood)));
        boltShaftGeo.dispose();

        const broadheadGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.019 * S, 0.018 * S], [0.014 * S, 0.036 * S], [0, 0.072 * S]
        ], 4)), 0.18);
        const broadhead = makeMesh('cb_loaded_bolt_head', broadheadGeo, matSteel);
        broadhead.position.set(0, boltY, boltTipZ - 0.072 * S);
        broadhead.rotation.x = Math.PI * 0.5;
        animGroup.add(broadhead);
        broadheadGeo.dispose();

        const fletchGeo = makeBeveledExtrude([
            [0, 0], [0.056 * S, 0], [0.042 * S, 0.022 * S], [0.008 * S, 0.020 * S]
        ], 0.004 * S, 0.001 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
        for (const sx of [-1, 1]) {
            const fletch = makeMesh(`cb_bolt_fletch_${sx > 0 ? 'l' : 'r'}`, fletchGeo, matLimb);
            fletch.position.set(sx * 0.006 * S, boltY + 0.002 * S, boltStartZ + 0.012 * S);
            fletch.rotation.z = sx * -0.78;
            animGroup.add(fletch);
        }
        fletchGeo.dispose();
    } else {
        // Compact Iron Sights (zero bore obstruction)
        const rearSightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.032 * S, 0], [-0.032 * S, 0.032 * S], [-0.016 * S, 0.032 * S],
            [-0.016 * S, 0.014 * S], [0.016 * S, 0.014 * S], [0.016 * S, 0.032 * S],
            [0.032 * S, 0.032 * S], [0.032 * S, 0]
        ], 0.024 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }), 0.14);
        const rearSight = markNamedPart(makeMesh('cb_iron_sight_rear', rearSightGeo, matBrass));
        rearSight.position.set(0, L.railTopY - 0.004 * S, L.receiverRearZ + 0.055 * S);
        animGroup.add(rearSight);
        rearSightGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.receiverY - 0.048 * S, forendCenterZ - 0.005 * S], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.railTopY + 0.009 * S, L.muzzleZ + 0.016 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY + (L.hasOptic ? 0.118 * S : 0.012 * S), receiverCenterZ + 0.025 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_crossbow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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