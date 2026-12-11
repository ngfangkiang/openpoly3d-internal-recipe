// Asset: electrified_stun_baton | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, ±Z strike plane)
// 5-Layer Hero Anatomy: Knurled Grip & D-Guard -> Emitter Collar & Core -> Insulator Shaft -> Shock Crown -> Twin Arc Prongs

export const meta = {
    id: 'electrified_stun_baton',
    name: 'Electrified Stun Baton',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'tactical_shock'],
    sceneTags: ['weapon', 'baton', 'stun_baton', 'scifi', 'cyber', 'tactical', 'electric', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        batonLength: { type: 'number', group: 'proportion', default: 0.66, min: 0.50, max: 0.86, step: 0.06 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasArcCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Arc Baton', values: { rarity: 'epic', accentColor: '', batonLength: 0.66, guardWidth: 0.22, hasArcCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Patrol Baton', values: { rarity: 'rare', accentColor: '', batonLength: 0.50, guardWidth: 0.16, hasArcCage: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Riot Pike', values: { rarity: 'legendary', accentColor: '', batonLength: 0.86, guardWidth: 0.30, hasArcCage: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Nightshock', values: { rarity: 'epic', accentColor: '#00E5FF', batonLength: 0.72, guardWidth: 0.22, hasArcCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shieldbreaker Truncheon', values: { rarity: 'legendary', accentColor: '#FF9E2C', batonLength: 0.60, guardWidth: 0.28, hasArcCage: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_riot_shield', 'tactical_enforcer_helmet', 'plasma_cell_pickup', 'scifi_patrol_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeFaceted, makeSkinnedTube, makeLightningBoltGeo,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const batonLength = clamp(options.batonLength, 0.50, 0.86, 0.66);
    const guardWidth = clamp(options.guardWidth, 0.16, 0.30, 0.22);
    const hasArcCage = options.hasArcCage !== undefined ? Boolean(options.hasArcCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, batonLength, guardWidth, hasArcCage, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#46505E', trim: '#B4C2D0', copper: '#C88D48', core: '#262C34', grip: '#282D34', insulator: '#6E7886', glow: '#2F9BFF' },
        epic: { armor: '#343B46', trim: '#BCC8D6', copper: '#D4A24C', core: '#22262E', grip: '#23272E', insulator: '#5A6370', glow: '#00E5FF' },
        legendary: { armor: '#2A3042', trim: '#D4A24C', copper: '#E0B45A', core: '#1D212C', grip: '#26232C', insulator: '#4C5468', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hasArcCage,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardH: 0.072 * S,
        guardThickX: 0.076 * S,
        collarH: 0.095 * S,
        collarW: 0.088 * S,
        collarD: 0.106 * S,
        shaftLen: batonLength * 0.64 * S,
        rShaftBase: 0.028 * S,
        rShaftTop: 0.036 * S,
        rInsulator: 0.048 * S,
        headH: batonLength * 0.28 * S,
        headW: 0.074 * S,
        headD: 0.118 * S,
        prongH: 0.125 * S,
        rRivet: 0.009 * S
    });

    const matArmor = makeMat('mat_baton_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_baton_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_baton_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_baton_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_baton_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matInsulator = makeMat('mat_baton_insulator', 'stone_mineral', {
        color: pal.insulator, roughness: 0.72, metalness: 0.04
    });
    const matArcCore = makeMat('mat_baton_arc_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matArcBolt = makeMat('mat_baton_arc_bolt', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true, vfxVertexFade: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baton_armor) matByName.mat_baton_armor.color.set(p.armor);
        if (matByName.mat_baton_trim) matByName.mat_baton_trim.color.set(p.trim);
        if (matByName.mat_baton_copper) matByName.mat_baton_copper.color.set(p.copper);
        if (matByName.mat_baton_insulator) matByName.mat_baton_insulator.color.set(p.insulator);
        if (matByName.mat_baton_arc_core) {
            matByName.mat_baton_arc_core.color.set(g);
            setDayEmissive(matByName.mat_baton_arc_core, g, 0.45);
            setNightEmissive(matByName.mat_baton_arc_core, g, 1.55);
        }
        if (matByName.mat_baton_arc_bolt) {
            matByName.mat_baton_arc_bolt.color.set(g);
            setDayEmissive(matByName.mat_baton_arc_bolt, g, 0.65);
            setNightEmissive(matByName.mat_baton_arc_bolt, g, 1.85);
        }
    });

    // 1. Ergonomic Knurled Grip + Tactical D-Knuckle Bow + Skinned Wrist Lanyard
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matArmor, gem: matArcCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'baton_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;

    const knuckleGeo = makeTaperedTube([
        [0, gripRes.pommelBottomY + 0.022 * S, 0.014 * S],
        [0, gripRes.pommelBottomY + 0.014 * S, 0.068 * S],
        [0, -0.02 * S, 0.082 * S],
        [0, gripRes.topY - 0.016 * S, 0.076 * S],
        [0, guardY - 0.008 * S, Math.min(hw * 0.72, 0.064 * S)]
    ], [0.011 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.011 * S], 14, 8, {
        profile: 'rect', aspect: 0.72, normalHint: [1, 0, 0]
    });
    animGroup.add(markNamedPart(makeMesh('baton_knuckle_guard', knuckleGeo, matArmor)));
    knuckleGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.4));
    const triggerSwitch = makeMesh('baton_activation_trigger', triggerGeo, matCopper);
    triggerSwitch.position.set(0, gripRes.topY - 0.038 * S, L.rGrip + 0.008 * S);
    animGroup.add(triggerSwitch);
    triggerGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const pommelRing = makeMesh('baton_pommel_ring', ringGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('baton_wrist_lanyard', [
        [0, 0, 0], [0.010 * S, -0.062 * S, -0.012 * S], [0.006 * S, -0.128 * S, -0.018 * S]
    ], [0.012 * S, 0.015 * S, 0.010 * S], matGrip, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.30
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Sculpted Emitter Crossguard, Power Cell Collar & Asymmetric Capacitor Pack
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.010 * S], [-hw * 0.72, -0.024 * S], [0, -0.032 * S],
        [hw * 0.72, -0.024 * S], [hw, 0.010 * S], [hw * 0.88, 0.038 * S],
        [hw * 0.44, 0.044 * S], [0, 0.048 * S], [-hw * 0.44, 0.044 * S], [-hw * 0.88, 0.038 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('baton_emitter_guard', guardGeo, matArmor));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const collarY = guardY + 0.068 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.014 * S, 2, 2.55, 0.92));
    const collarMesh = markNamedPart(makeMesh('baton_power_collar', collarGeo, matCore));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const frameTopY = collarY + L.collarH * 0.46;
    const collarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW * 0.94, 0.024 * S, L.collarD * 0.94, 0.008 * S, 2, 2.5));
    const collarCap = makeMesh('baton_collar_bezel', collarCapGeo, matTrim);
    collarCap.position.set(0, frameTopY, 0);
    animGroup.add(collarCap);
    collarCapGeo.dispose();

    // Asymmetric side capacitor cell (+X) and recessed telemetry bay (-X)
    const cellPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.082 * S, 0.056 * S, 0.010 * S, 2, 2.5));
    const cellPod = markNamedPart(makeMesh('baton_capacitor_cell', cellPodGeo, matArmor));
    cellPod.position.set(L.collarW * 0.5 + 0.010 * S, collarY - 0.004 * S, 0);
    animGroup.add(cellPod);
    cellPodGeo.dispose();

    const cellBandGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.062 * S, 0.004 * S, 2, 2.4);
    for (const [idx, oy] of [-0.024 * S, 0.024 * S].entries()) {
        const band = makeMesh(`baton_cell_band_${idx}`, cellBandGeo, matCopper);
        band.position.set(L.collarW * 0.5 + 0.010 * S, collarY + oy, 0);
        animGroup.add(band);
    }
    cellBandGeo.dispose();

    const diagBayGeo = makeRecessedPanel(0.018 * S, 0.064 * S, 0.072 * S, 0.008 * S, 0.008 * S, 0.003 * S, { face: '-x' });
    const diagBay = markNamedPart(makeMesh('baton_telemetry_bay', diagBayGeo, matTrim));
    diagBay.position.set(-L.collarW * 0.5 - 0.002 * S, collarY, 0);
    animGroup.add(diagBay);
    diagBayGeo.dispose();

    const hudMat = makeCanvasDecal('mat_baton_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(28 + i * 50, 36, 36, 78);
        }
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('95kV', w * 0.5, 206, w - 40);
    }, {
        width: 256, height: 256, roughness: 0.22, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.1 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });
    mountSurfaceDecal('baton_telemetry_decal', diagBay, hudMat, [0.050 * S, 0.044 * S], {
        face: '-x', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const hazardMat = makeCanvasDecal('mat_baton_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B830';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.56, h * 0.14);
        ctx2d.lineTo(w * 0.28, h * 0.54);
        ctx2d.lineTo(w * 0.48, h * 0.54);
        ctx2d.lineTo(w * 0.42, h * 0.86);
        ctx2d.lineTo(w * 0.72, h * 0.46);
        ctx2d.lineTo(w * 0.52, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.20 });
    mountSurfaceDecal('baton_cell_hazard', cellPod, hazardMat, [0.042 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Guard Rivets & Tip Bumpers
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.042 * S, 0.036 * S, 0.010 * S, 2, 2.5));
        const tipCap = makeMesh(`baton_guard_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCopper);
        tipCap.position.set(0, guardY + 0.014 * S, sz * (hw - 0.008 * S));
        animGroup.add(tipCap);
        tipCapGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`baton_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Energy Core Pivot (Spinning Plasma Capacitor inside Collar Window)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, collarY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    corePivot.add(makeMesh('baton_plasma_core', coreGeo, matArcCore, false));
    coreGeo.dispose();

    // 3. Stepped Impact Shaft, High-Voltage Insulator Stack & Plasma Conduits
    const shaftStartY = frameTopY - 0.006 * S;
    const shaftEndY = shaftStartY + L.shaftLen;

    const spineGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.15, 0],
        [L.rShaftBase, 0.03 * S],
        [L.rShaftBase * 0.94, L.shaftLen * 0.48],
        [L.rShaftTop, L.shaftLen * 0.88],
        [L.rShaftTop * 1.12, L.shaftLen],
        [0, L.shaftLen]
    ], 16, null, 38);
    const spineMesh = markNamedPart(makeMesh('baton_shaft_spine', spineGeo, matCore));
    spineMesh.position.set(0, shaftStartY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Chunky lower armored sleeve with recessed cooling vents
    const sleeveH = L.shaftLen * 0.36;
    const sleeveY = shaftStartY + sleeveH * 0.52;
    const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftBase * 2.45, sleeveH, L.rShaftBase * 2.75, 0.010 * S, 2, 2.5, 1.08));
    const sleeveMesh = markNamedPart(makeMesh('baton_lower_sleeve', sleeveGeo, matArmor));
    sleeveMesh.position.set(0, sleeveY, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    for (const [idx, sx] of [-1, 1].entries()) {
        const ventGeo = makeRecessedPanel(0.012 * S, sleeveH * 0.68, L.rShaftBase * 1.65, 0.007 * S, 0.007 * S, 0.003 * S, { face: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`baton_shaft_vent_${idx}`, ventGeo, matTrim);
        vent.position.set(sx * (L.rShaftBase * 1.24), sleeveY, 0);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // 4 Ceramic/Titanium High-Voltage Insulator Rings along Upper Shaft
    const ringCount = 4;
    const insulStart = shaftStartY + sleeveH + 0.028 * S;
    const insulSpan = Math.max(0.10 * S, (shaftEndY - insulStart) - 0.026 * S);
    const insulGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rInsulator * 0.74, -0.014 * S],
        [L.rInsulator, -0.005 * S],
        [L.rInsulator, 0.005 * S],
        [L.rInsulator * 0.74, 0.014 * S],
        [0, 0.014 * S]
    ], 16, null, 36);
    for (let i = 0; i < ringCount; i++) {
        const t = ringCount > 1 ? i / (ringCount - 1) : 0.5;
        const ring = makeMesh(`baton_insulator_ring_${i}`, insulGeo, i % 2 === 0 ? matInsulator : matCopper);
        ring.position.set(0, insulStart + t * insulSpan, 0);
        animGroup.add(ring);
    }
    insulGeo.dispose();

    // Glowing Plasma Conduit Strips along ±Z spine
    const conduitGeo = makeRoundedBox(0.014 * S, L.shaftLen * 0.88, 0.016 * S, 0.004 * S, 2, 2.3);
    for (const sz of [-1, 1]) {
        const conduit = makeMesh(`baton_plasma_conduit_${sz > 0 ? 'f' : 'b'}`, conduitGeo, matArcCore, false);
        conduit.position.set(0, shaftStartY + L.shaftLen * 0.50, sz * (L.rShaftTop * 0.94));
        animGroup.add(conduit);
    }
    conduitGeo.dispose();

    // 4. Heavy Sculpted Stun Crown / Impact Head & Contact Plates
    const headBaseY = shaftEndY - 0.014 * S;
    const headCenterY = headBaseY + L.headH * 0.50;
    const hd = L.headD * 0.5;
    const hh = L.headH * 0.5;

    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hd * 0.72, -hh],
        [hd * 0.72, -hh],
        [hd, -hh * 0.25],
        [hd * 0.92, hh * 0.72],
        [hd * 0.62, hh],
        [-hd * 0.62, hh],
        [-hd * 0.92, hh * 0.72],
        [-hd, -hh * 0.25]
    ], L.headW, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
    const headMesh = markNamedPart(makeMesh('baton_shock_head', headGeo, matTrim));
    headMesh.position.set(0, headCenterY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    // Recessed side coils on ±X of shock head
    for (const [idx, sx] of [-1, 1].entries()) {
        const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.headH * 0.70, L.headD * 0.64, 0.005 * S, 2, 2.4));
        const sidePlate = makeMesh(`baton_head_cheek_${idx}`, sidePlateGeo, matArmor);
        sidePlate.position.set(sx * (L.headW * 0.5 + 0.002 * S), headCenterY, 0);
        animGroup.add(sidePlate);
        sidePlateGeo.dispose();

        const coreSlotGeo = makeRoundedBox(0.010 * S, L.headH * 0.44, 0.022 * S, 0.003 * S, 2, 2.2);
        const coreSlot = makeMesh(`baton_head_glow_slot_${idx}`, coreSlotGeo, matArcCore, false);
        coreSlot.position.set(sx * (L.headW * 0.5 + 0.009 * S), headCenterY, 0);
        animGroup.add(coreSlot);
        coreSlotGeo.dispose();
    }

    // ±Z Heavy Copper Electrode Contact Plates & Studs
    const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.66, L.headH * 0.76, 0.020 * S, 0.006 * S, 2, 2.4));
        const plate = makeMesh(`baton_electrode_plate_${sz > 0 ? 'f' : 'b'}`, plateGeo, matCopper);
        plate.position.set(0, headCenterY, sz * (hd + 0.002 * S));
        animGroup.add(plate);
        plateGeo.dispose();

        for (const [k, oy] of [-L.headH * 0.22, L.headH * 0.22].entries()) {
            const stud = makeMesh(`baton_contact_stud_${sz > 0 ? 'f' : 'b'}_${k}`, studGeo, matTrim);
            stud.position.set(0, headCenterY + oy, sz * (hd + 0.011 * S));
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // 5. Structural Toggle: Twin High-Voltage Arc Prongs + Conductor Rails vs Compact Truncheon Cap
    let tipY = headCenterY + hh + 0.036 * S;
    if (L.hasArcCage) {
        const railStartY = guardY + 0.024 * S;
        const railEndY = headCenterY - hh * 0.45;
        const railZ = Math.max(hd * 0.88, hw * 0.74);
        for (const sz of [-1, 1]) {
            const railGeo = makeTaperedTube([
                [0, railStartY, sz * (hw * 0.72)],
                [0, railStartY + 0.06 * S, sz * railZ],
                [0, railEndY - 0.04 * S, sz * railZ],
                [0, railEndY + 0.02 * S, sz * (hd * 0.76)]
            ], [0.009 * S, 0.010 * S, 0.010 * S, 0.009 * S], 14, 8, {
                profile: 'rect', aspect: 0.75, normalHint: [1, 0, 0]
            });
            animGroup.add(markNamedPart(makeMesh(`baton_arc_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matArmor)));
            railGeo.dispose();

            const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [sz * (hd * 0.34), -0.016 * S],
                [sz * (hd * 0.76), -0.016 * S],
                [sz * (hd * 0.86), L.prongH * 0.56],
                [sz * (hd * 0.46), L.prongH],
                [sz * (hd * 0.26), L.prongH * 0.88],
                [sz * (hd * 0.48), L.prongH * 0.48]
            ], L.headW * 0.52, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
            const prong = markNamedPart(makeMesh(`baton_arc_prong_${sz > 0 ? 'f' : 'b'}`, prongGeo, matCopper));
            prong.position.set(0, headCenterY + hh - 0.006 * S, 0);
            animGroup.add(prong);
            prongGeo.dispose();
        }

        const arcY = headCenterY + hh + L.prongH * 0.78;
        const arcZ = hd * 0.40;
        const boltGeo = makeLightningBoltGeo([0, arcY, -arcZ], [0, arcY, arcZ], {
            segments: 8, jaggedness: 0.018 * S, radius: 0.006 * S, branches: 1, seed: 42, vfxFadeEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('baton_electric_arc', boltGeo, matArcBolt, false)));
        boltGeo.dispose();

        if (roleProfile.enableEnergyCore) {
            const subBoltGeo = makeLightningBoltGeo([0, arcY - 0.026 * S, -arcZ * 1.12], [0, arcY - 0.026 * S, arcZ * 1.12], {
                segments: 7, jaggedness: 0.014 * S, radius: 0.004 * S, branches: 0, seed: 99, vfxFadeEnds: true
            });
            animGroup.add(makeMesh('baton_electric_arc_sub', subBoltGeo, matArcBolt, false));
            subBoltGeo.dispose();
        }
        tipY = headCenterY + hh + L.prongH;
    } else {
        const capGeo = makeLatheProfile([
            [0, 0],
            [L.headW * 0.56, 0],
            [L.headW * 0.52, 0.020 * S],
            [L.headW * 0.30, 0.044 * S],
            [0, 0.050 * S]
        ], 14, [1, 1, 1.35], 34);
        const capMesh = markNamedPart(makeMesh('baton_compact_crown', capGeo, matCopper));
        capMesh.position.set(0, headCenterY + hh - 0.008 * S, 0);
        animGroup.add(capMesh);
        capGeo.dispose();
        tipY = headCenterY + hh + 0.044 * S;
    }

    // 6. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_baton_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}