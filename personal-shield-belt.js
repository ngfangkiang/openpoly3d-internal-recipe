// Asset: personal_shield_belt | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted sci-fi personal shield generator belt with hinged emitter shutters, pop-up capacitor cell, and spinning energy core.
// Rig: hinge_mechanism | Pivot: attach-point (locked) | 4-View Stylized Vinyl-Hero Spec

export const meta = {
    id: 'personal_shield_belt',
    name: 'Personal Shield Belt',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_waist', 'deployable_shield', 'removable_power_cell'],
    sceneTags: ['belt', 'shield', 'wearable', 'scifi', 'tactical', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_cyan', options: ['aegis_cyan', 'vanguard_amber', 'phantom_magenta'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.3, min: 0.0, max: 1.0, step: 0.1 },
        hasSidePods: { type: 'boolean', group: 'structure', default: true },
        hasHoloRim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Standby', values: { colorway: 'aegis_cyan', fitClearance: 1.0, openAmount: 0.3, hasSidePods: true, hasHoloRim: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Minimal', values: { colorway: 'aegis_cyan', fitClearance: 0.9, openAmount: 0.0, hasSidePods: false, hasHoloRim: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Vanguard Overdrive', values: { colorway: 'vanguard_amber', fitClearance: 1.2, openAmount: 0.9, hasSidePods: true, hasHoloRim: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Phantom Night Pulse', values: { colorway: 'phantom_magenta', fitClearance: 1.05, openAmount: 0.8, hasSidePods: true, hasHoloRim: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Emitter', values: { colorway: 'vanguard_amber', fitClearance: 1.0, openAmount: 0.5, hasSidePods: false, hasHoloRim: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_eva_helmet', 'plasma_pistol_compact', 'holo_barrier_vfx', 'cyber_utility_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_cyan', 'vanguard_amber', 'phantom_magenta'], 'aegis_cyan');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
    const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
    const hasHoloRim = options.hasHoloRim !== undefined ? Boolean(options.hasHoloRim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasSidePods, hasHoloRim, nightMode, scale: S });

    const PALETTES = {
        aegis_cyan: { armor: '#2F6FD6', trim: '#D4A24C', leather: '#4B3A2C', frame: '#3A414A', steel: '#B8C4D0', core: '#00E5FF' },
        vanguard_amber: { armor: '#525964', trim: '#D4A24C', leather: '#5A3A22', frame: '#2E333B', steel: '#B8C4D0', core: '#FF9E2C' },
        phantom_magenta: { armor: '#3B3F54', trim: '#B8C4D0', leather: '#332A38', frame: '#252830', steel: '#9AA8B8', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_cyan;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        waistRx: Math.max(0.185, (clr.torsoHalfW || 0.19) * 1.04) * fitClearance * S,
        waistRz: Math.max(0.138, (clr.torsoDepth || 0.26) * 0.56) * fitClearance * S,
        beltH: 0.072 * S,
        beltThick: 0.022 * S,
        buckleW: 0.148 * S,
        buckleH: 0.106 * S,
        buckleD: 0.048 * S,
        rearPackW: 0.132 * S,
        rearPackH: 0.092 * S,
        rearPackD: 0.044 * S,
        rCore: 0.028 * S,
        rDome: 0.036 * S,
        rBolt: 0.0085 * S,
        rCell: 0.021 * S,
        rCable: 0.0075 * S,
        rHinge: 0.007 * S,
        cellSlideMax: 0.045 * S
    });

    const matArmor = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_belt_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_dark_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_metal_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_metal_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCore = makeMat('mat_emissive_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_rear_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#18202A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, -Math.PI * 0.78, Math.PI * 0.35);
        ctx.stroke();
        ctx.strokeStyle = '#3A4656';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, Math.PI * 0.42, Math.PI * 0.82);
        ctx.stroke();
        ctx.fillStyle = '#E6F2FA';
        ctx.font = `bold ${Math.round(w * 0.18)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('94%', cx, cy - h * 0.04, w * 0.52);
        ctx.fillStyle = pal.core;
        ctx.font = `bold ${Math.round(w * 0.10)}px sans-serif`;
        ctx.fillText('SHIELD', cx, cy + h * 0.16, w * 0.52);
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.08,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_cyan;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.armor);
        if (matByName.mat_belt_leather) matByName.mat_belt_leather.color.set(p.leather);
        if (matByName.mat_dark_frame) matByName.mat_dark_frame.color.set(p.frame);
        if (matByName.mat_metal_brass) matByName.mat_metal_brass.color.set(p.trim);
        if (matByName.mat_metal_steel) matByName.mat_metal_steel.color.set(p.steel);
        if (matByName.mat_emissive_core) {
            matByName.mat_emissive_core.color.set(p.core);
            setDayEmissive(matByName.mat_emissive_core, p.core, 0.30);
            setNightEmissive(matByName.mat_emissive_core, p.core, 1.5);
        }
        if (matByName.mat_rear_gauge_decal) {
            setDayEmissive(matByName.mat_rear_gauge_decal, p.core, 0.18);
            setNightEmissive(matByName.mat_rear_gauge_decal, p.core, 0.85);
        }
    });

    const evalBeltPt = (angRad, radialOff = 0, yVal = 0) => {
        const sx = Math.sin(angRad);
        const cz = Math.cos(angRad);
        return [(L.waistRx + radialOff) * sx, yVal, (L.waistRz + radialOff) * cz];
    };
    const evalBeltYaw = (angRad) => Math.atan2(L.waistRz * Math.sin(angRad), L.waistRx * Math.cos(angRad));

    const loopPts = [];
    const innerLoopPts = [];
    const topRailPts = [];
    const botRailPts = [];
    const loopCount = lodSeg(32, 20);
    for (let i = 0; i < loopCount; i++) {
        const a = (i / loopCount) * Math.PI * 2;
        loopPts.push(evalBeltPt(a, 0, 0));
        innerLoopPts.push(evalBeltPt(a, -L.beltThick * 0.42, 0));
        topRailPts.push(evalBeltPt(a, L.beltThick * 0.48, L.beltH * 0.38));
        botRailPts.push(evalBeltPt(a, L.beltThick * 0.48, -L.beltH * 0.38));
    }

    const beltStrap = markNamedPart(makeMesh(
        'belt_strap_main',
        makeTaperedTube(loopPts, L.beltThick * 0.54, lodSeg(40, 24), lodSeg(10, 6), {
            profile: 'strap', aspect: L.beltH / (L.beltThick * 1.08), closed: true, normalHint: [0, 1, 0]
        }),
        matLeather
    ));
    const beltLiner = makeMesh(
        'belt_inner_liner',
        makeTaperedTube(innerLoopPts, L.beltThick * 0.32, lodSeg(36, 20), lodSeg(8, 6), {
            profile: 'strap', aspect: (L.beltH * 0.82) / (L.beltThick * 0.64), closed: true, normalHint: [0, 1, 0]
        }),
        matFrame
    );
    const beltRailTop = makeMesh(
        'belt_rail_top',
        makeTaperedTube(topRailPts, 0.0062 * S, lodSeg(36, 20), 6, { closed: true, normalHint: [0, 1, 0] }),
        matTrim
    );
    const beltRailBot = makeMesh(
        'belt_rail_bot',
        makeTaperedTube(botRailPts, 0.0062 * S, lodSeg(36, 20), 6, { closed: true, normalHint: [0, 1, 0] }),
        matTrim
    );
    animGroup.add(beltStrap, beltLiner, beltRailTop, beltRailBot);

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.004 * S], [L.rBolt * 0.72, 0.0075 * S], [0, 0.0085 * S]
    ], lodSeg(10, 6));

    const plateAnglesDeg = [42, -42, 92, -92, 138, -138];
    const plateGeo = makeRoundedBox(0.072 * S, L.beltH * 1.08, 0.022 * S, 0.0065 * S, 2, 2.4);
    for (const [idx, deg] of plateAnglesDeg.entries()) {
        const rad = THREE.MathUtils.degToRad(deg);
        const platePos = evalBeltPt(rad, L.beltThick * 0.44, 0);
        const plate = makeMesh(`belt_armor_plate_${idx + 1}`, plateGeo, matArmor);
        plate.position.set(platePos[0], platePos[1], platePos[2]);
        plate.rotation.y = evalBeltYaw(rad);
        for (const [bIdx, bx] of [-0.022 * S, 0.022 * S].entries()) {
            const bolt = makeMesh(`belt_plate_bolt_${idx + 1}_${bIdx + 1}`, boltGeo, matTrim);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(bx, 0, 0.009 * S);
            plate.add(bolt);
        }
        animGroup.add(plate);
    }

    const buckleGroup = markNamedPart(makeMesh(
        'shield_buckle_housing',
        makeRecessedPanel(L.buckleW, L.buckleH, L.buckleD, 0.022 * S, 0.020 * S, 0.008 * S, { face: '+z' }),
        matArmor
    ));
    buckleGroup.position.set(0, 0, L.waistRz + L.beltThick * 0.35 + L.buckleD * 0.28);
    animGroup.add(buckleGroup);

    const buckleBacking = makeMesh(
        'shield_buckle_collar',
        makeRoundedBox(L.buckleW * 1.12, L.buckleH * 0.84, 0.024 * S, 0.008 * S, 2, 2.3),
        matFrame
    );
    buckleBacking.position.set(0, 0, -L.buckleD * 0.34);
    buckleGroup.add(buckleBacking);

    for (const [bIdx, ySign] of [1, -1].entries()) {
        const brow = makeMesh(
            `shield_buckle_brow_${bIdx === 0 ? 'top' : 'bot'}`,
            makeRoundedBox(L.buckleW * 0.78, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4),
            matTrim
        );
        brow.position.set(0, ySign * (L.buckleH * 0.5 + 0.003 * S), 0.006 * S);
        buckleGroup.add(brow);
    }

    for (const [cIdx, cx] of [-L.buckleW * 0.40, L.buckleW * 0.40].entries()) {
        for (const [rIdx, cy] of [L.buckleH * 0.36, -L.buckleH * 0.36].entries()) {
            const bolt = makeMesh(`buckle_corner_bolt_${cIdx + 1}_${rIdx + 1}`, boltGeo, matSteel);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(cx, cy, L.buckleD * 0.48);
            buckleGroup.add(bolt);
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', buckleGroup, [0, 0, L.buckleD * 0.14], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreCrystal = markNamedPart(makeMesh(
        'shield_core_crystal',
        makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)),
        matCore,
        false
    ));
    coreCrystal.scale.set(1.0, 1.0, 0.65);
    corePivot.add(coreCrystal);

    const coreRingPts = [];
    const ringSegs = lodSeg(18, 12);
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        coreRingPts.push([Math.cos(a) * (L.rCore * 1.24), Math.sin(a) * (L.rCore * 1.24), 0.004 * S]);
    }
    const coreStabilizerRing = makeMesh(
        'shield_core_ring',
        makeTaperedTube(coreRingPts, 0.0048 * S, lodSeg(24, 14), 6, { closed: true, normalHint: [0, 0, 1] }),
        matSteel
    );
    corePivot.add(coreStabilizerRing);

    const domePts = [[0, 0]];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const ang = t * Math.PI * 0.5;
        domePts.push([Math.cos(ang) * L.rDome, Math.sin(ang) * (L.rDome * 0.52)]);
    }
    const coreGlassDome = makeMesh(
        'shield_emitter_dome',
        makeLatheProfile(domePts, lodSeg(18, 12)),
        matGlass,
        false
    );
    coreGlassDome.rotation.x = Math.PI * 0.5;
    coreGlassDome.position.set(0, 0, L.buckleD * 0.24);
    buckleGroup.add(coreGlassDome);

    if (hasHoloRim) {
        const holoRingPts = [];
        const rHolo = L.rDome * 1.32;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            holoRingPts.push([Math.cos(a) * rHolo, Math.sin(a) * rHolo * 0.78, L.buckleD * 0.56]);
        }
        const holoRim = markNamedPart(makeMesh(
            'shield_holo_emitter_rim',
            makeTaperedTube(holoRingPts, 0.0045 * S, lodSeg(24, 14), 6, { closed: true, normalHint: [0, 0, 1] }),
            matCore,
            false
        ));
        buckleGroup.add(holoRim);

        for (const [pIdx, pAng] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
            const pBase = [Math.cos(pAng) * L.rDome * 1.05, Math.sin(pAng) * L.rDome * 0.82, L.buckleD * 0.34];
            const pTip = [Math.cos(pAng) * rHolo, Math.sin(pAng) * rHolo * 0.78, L.buckleD * 0.56];
            makeStrutBetween(`emitter_prong_${pIdx + 1}`, pBase, pTip, [0.0055 * S, 0.0042 * S], matSteel, {
                embedA: 0.010 * S, embedB: 0.004 * S, radialSeg: 6, parent: buckleGroup
            });
        }
    }

    const openRad = THREE.MathUtils.degToRad(openAmount * 105);
    const hingePinGeo = makeLatheProfile([
        [0, -L.buckleH * 0.34], [L.rHinge, -L.buckleH * 0.34], [L.rHinge, L.buckleH * 0.34], [0, L.buckleH * 0.34]
    ], 8);
    const doorPanelW = L.buckleW * 0.38;
    const doorPanelGeo = makeRoundedBox(doorPanelW, L.buckleH * 0.66, 0.014 * S, 0.0045 * S, 2, 2.4);
    const doorVaneGeo = makeRoundedBox(doorPanelW * 0.65, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.3);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pivotName = `door_${side}_pivot`;
        const doorPivot = markNamedPart(mountPivotAtLocal(
            pivotName,
            buckleGroup,
            [sgn * (L.buckleW * 0.44), 0, L.buckleD * 0.52],
            {
                role: 'emitter_shutter',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: side === 'l' ? { y: [0, 115] } : { y: [-115, 0] },
                defaultOpenRatio: openAmount
            }
        ));

        const hingeKnuckle = makeMesh(`shutter_hinge_${side}`, hingePinGeo, matSteel);
        hingeKnuckle.position.set(0, 0, -0.005 * S);
        doorPivot.add(hingeKnuckle);

        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, sgn * openRad, 0] });
        const shutterLeaf = makeMesh(`emitter_shutter_${side}`, doorPanelGeo, matArmor);
        shutterLeaf.position.set(-sgn * (doorPanelW * 0.5 + 0.004 * S), 0, 0.006 * S);
        doorOffset.add(shutterLeaf);

        const vaneAccent = makeMesh(`emitter_vane_rib_${side}`, doorVaneGeo, matTrim);
        vaneAccent.position.set(-sgn * (doorPanelW * 0.5 + 0.004 * S), 0, 0.014 * S);
        doorOffset.add(vaneAccent);
    }

    const leverPivot = markNamedPart(mountPivotAtLocal(
        'lever_pivot',
        buckleGroup,
        [-L.buckleW * 0.36, L.buckleH * 0.48, L.buckleD * 0.14],
        { role: 'overload_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 0] } }
    ));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.65, 0, 0] });
    const leverArm = makeMesh('overload_lever_arm', makeRoundedBox(0.022 * S, 0.032 * S, 0.016 * S, 0.004 * S, 2, 2.3), matSteel);
    leverArm.position.set(0, 0.014 * S, 0);
    const leverTip = makeMesh('overload_lever_tip', makeRoundedBox(0.028 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, 2.4), matCore, false);
    leverTip.position.set(0, 0.028 * S, 0.004 * S);
    leverOffset.add(leverArm, leverTip);

    const rearPack = markNamedPart(makeMesh(
        'rear_power_bank',
        makeRoundedBox(L.rearPackW, L.rearPackH, L.rearPackD, 0.011 * S, 2, 2.4, 0.90),
        matArmor
    ));
    rearPack.position.set(0, 0, -(L.waistRz + L.beltThick * 0.32 + L.rearPackD * 0.28));
    animGroup.add(rearPack);

    const rearChassis = makeMesh(
        'rear_power_chassis',
        makeRoundedBox(L.rearPackW * 1.12, L.rearPackH * 0.72, 0.022 * S, 0.007 * S, 2, 2.3),
        matFrame
    );
    rearChassis.position.set(0, 0, L.rearPackD * 0.30);
    rearPack.add(rearChassis);

    const finGeo = makeRoundedBox(0.011 * S, L.rearPackH * 0.76, 0.016 * S, 0.003 * S, 2, 2.3);
    for (const [fIdx, fx] of [-0.044 * S, 0.044 * S].entries()) {
        const fin = makeMesh(`rear_heatsink_fin_${fIdx + 1}`, finGeo, matTrim);
        fin.position.set(fx, 0, -L.rearPackD * 0.44);
        rearPack.add(fin);
    }

    const dialBezel = makeMesh(
        'rear_gauge_bezel',
        makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.026 * S, 0.008 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(18, 12)),
        matSteel
    );
    dialBezel.rotation.x = -Math.PI * 0.5;
    dialBezel.position.set(0, 0, -L.rearPackD * 0.46);
    rearPack.add(dialBezel);

    mountSurfaceDecal('rear_gauge_face', dialBezel, matDialDecal, [0.040 * S, 0.040 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: dialBezel
    });

    if (hasSidePods) {
        const podLPos = evalBeltPt(Math.PI * 0.5, L.beltThick * 0.62, 0);
        const podLCradle = markNamedPart(makeMesh(
            'capacitor_holster_l',
            makeRoundedBox(0.052 * S, L.beltH * 1.18, 0.056 * S, 0.010 * S, 2, 2.4),
            matFrame
        ));
        podLCradle.position.set(podLPos[0] + 0.014 * S, podLPos[1], podLPos[2]);
        animGroup.add(podLCradle);

        const cellPivot = markNamedPart(mountPivotAtLocal(
            'drawer_cell_pivot',
            podLCradle,
            [0.004 * S, 0.012 * S, 0],
            {
                role: 'capacitor_cell_slide',
                kind: 'prismatic_slide',
                order: 'XYZ',
                axes: ['y'],
                limitsMeters: { y: [0, L.cellSlideMax] },
                defaultOpenRatio: openAmount
            }
        ));
        const cellOffset = makeOffsetGroup(cellPivot, 'drawer_cell_offset', { pos: [0, openAmount * L.cellSlideMax, 0] });

        const cellBody = makeMesh(
            'capacitor_cell_body',
            makeLatheProfile([
                [0, -0.036 * S], [L.rCell, -0.036 * S], [L.rCell, 0.024 * S],
                [L.rCell * 0.84, 0.034 * S], [0, 0.034 * S]
            ], lodSeg(14, 8)),
            matSteel
        );
        const cellGlowBand = makeMesh(
            'capacitor_cell_glow',
            makeLatheProfile([
                [0, 0.006 * S], [L.rCell * 1.06, 0.006 * S], [L.rCell * 1.06, 0.020 * S], [0, 0.020 * S]
            ], lodSeg(14, 8)),
            matCore,
            false
        );
        const cellPullTab = makeMesh(
            'capacitor_pull_tab',
            makeRoundedBox(0.024 * S, 0.012 * S, 0.009 * S, 0.003 * S, 2, 2.3),
            matTrim
        );
        cellPullTab.position.set(0, 0.038 * S, 0);
        cellOffset.add(cellBody, cellGlowBand, cellPullTab);

        const podRPos = evalBeltPt(-Math.PI * 0.5, L.beltThick * 0.62, -0.006 * S);
        const pouchR = markNamedPart(makeMesh(
            'tactical_pouch_r',
            makeRoundedBox(0.044 * S, L.beltH * 1.16, 0.078 * S, 0.011 * S, 2, 2.4),
            matLeather
        ));
        pouchR.position.set(podRPos[0] - 0.012 * S, podRPos[1], podRPos[2]);
        const pouchFlap = makeMesh(
            'tactical_pouch_flap_r',
            makeRoundedBox(0.048 * S, 0.032 * S, 0.082 * S, 0.009 * S, 2, 2.4),
            matArmor
        );
        pouchFlap.position.set(-0.003 * S, L.beltH * 0.44, 0);
        const pouchClasp = makeMesh(
            'tactical_pouch_clasp_r',
            makeRoundedBox(0.012 * S, 0.024 * S, 0.022 * S, 0.003 * S, 2, 2.3),
            matTrim
        );
        pouchClasp.position.set(-0.024 * S, 0.008 * S, 0);
        const sensorStub = makeMesh(
            'tactical_sensor_stub_r',
            makeLatheProfile([[0, 0], [0.007 * S, 0], [0.005 * S, 0.038 * S], [0, 0.042 * S]], 8),
            matSteel
        );
        sensorStub.position.set(0.004 * S, L.beltH * 0.56, -0.022 * S);
        pouchR.add(pouchFlap, pouchClasp, sensorStub);
        animGroup.add(pouchR);

        const cableLPts = [
            [L.rearPackW * 0.36, -0.014 * S, -(L.waistRz + L.beltThick * 0.45)],
            evalBeltPt(THREE.MathUtils.degToRad(128), L.beltThick * 0.92, -0.022 * S),
            evalBeltPt(THREE.MathUtils.degToRad(104), L.beltThick * 0.96, -0.016 * S),
            [podLPos[0] + 0.008 * S, -0.012 * S, podLPos[2] - 0.018 * S]
        ];
        const cableRPts = [
            [-L.rearPackW * 0.36, -0.014 * S, -(L.waistRz + L.beltThick * 0.45)],
            evalBeltPt(THREE.MathUtils.degToRad(-128), L.beltThick * 0.92, -0.022 * S),
            evalBeltPt(THREE.MathUtils.degToRad(-104), L.beltThick * 0.96, -0.016 * S),
            [podRPos[0] - 0.008 * S, -0.012 * S, podRPos[2] - 0.024 * S]
        ];
        animGroup.add(
            makeMesh('power_conduit_l', makeTaperedTube(cableLPts, L.rCable, 14, 6), matFrame),
            makeMesh('power_conduit_r', makeTaperedTube(cableRPts, L.rCable, 14, 6), matFrame)
        );
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('vfx_emitter', corePivot, [0, 0, 0.034 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('belt_pouch_l', animGroup, [L.waistRx + 0.048 * S, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('hip_holster_r', animGroup, [-(L.waistRx + 0.048 * S), 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['weapon_ranged', 'tool'] });

    addCollider({
        name: 'col_belt_ring', type: 'box', parentNode: animGroup,
        center: [0, 0, 0], halfExtents: [L.waistRx + 0.05 * S, L.beltH * 0.65, L.waistRz + 0.05 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_front_buckle', type: 'box', parentNode: buckleGroup,
        center: [0, 0, 0.008 * S], halfExtents: [L.buckleW * 0.54, L.buckleH * 0.54, L.buckleD * 0.62], layer: 'equipment'
    });
    addCollider({
        name: 'col_rear_pack', type: 'box', parentNode: rearPack,
        center: [0, 0, 0], halfExtents: [L.rearPackW * 0.55, L.rearPackH * 0.55, L.rearPackD * 0.55], layer: 'equipment'
    });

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