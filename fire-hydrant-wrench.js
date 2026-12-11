// Asset: fire_hydrant_wrench | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty firefighter hydrant spanner & pentagon valve wrench (vinyl_chibi melee/tool hybrid)
// Features: 5-sided pentagon valve box head, curved hose-coupling spanner claw, adjustable collar ring, high-vis reflective stripe & pressure gauge, braided lanyard tassel.

export const meta = {
    id: 'fire_hydrant_wrench',
    name: 'Fire Hydrant Spanner Wrench',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'valve_tool', 'energy_core'],
    sceneTags: ['weapon', 'wrench', 'tool', 'firefighter', 'rescue', 'hydrant', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.68, step: 0.04 },
        headWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasSafetyLanyard: { type: 'boolean', group: 'structure', default: true },
        hasTorqueGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Chiefs Hydrant Spanner',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.54, headWidth: 0.28, hasSafetyLanyard: true, hasTorqueGauge: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Valve Key',
            values: { rarity: 'rare', accentColor: '', shaftLength: 0.42, headWidth: 0.22, hasSafetyLanyard: false, hasTorqueGauge: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Mainline Breaker',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.68, headWidth: 0.36, hasSafetyLanyard: true, hasTorqueGauge: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Rescue High-Vis',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.58, headWidth: 0.30, hasSafetyLanyard: true, hasTorqueGauge: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Brass Heritage Wrench',
            values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.48, headWidth: 0.34, hasSafetyLanyard: true, hasTorqueGauge: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['firefighter_rescue_axe', 'pressurized_fire_hose_nozzle', 'heavy_halligan_bar', 'city_fire_hydrant_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.42, 0.68, 0.54);
    const headWidth = clamp(options.headWidth, 0.22, 0.36, 0.28);
    const hasSafetyLanyard = options.hasSafetyLanyard !== undefined ? Boolean(options.hasSafetyLanyard) : true;
    const hasTorqueGauge = options.hasTorqueGauge !== undefined ? Boolean(options.hasTorqueGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headWidth, hasSafetyLanyard, hasTorqueGauge, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            body: '#C93B4B', steel: '#B8C4D0', brass: '#8E99A8', darkIron: '#3A414A',
            grip: '#2E333B', lanyard: '#E2C285', glow: '#FF9E2C'
        },
        epic: {
            body: '#D4A24C', steel: '#DCE4EC', brass: '#C93B4B', darkIron: '#2C313A',
            grip: '#3A2820', lanyard: '#C93B4B', glow: '#00E5FF'
        },
        legendary: {
            body: '#C93B4B', steel: '#DCE4EC', brass: '#D4A24C', darkIron: '#2E333B',
            grip: '#262A30', lanyard: '#FF9E2C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.26 * S,
        rGrip: 0.026 * S,
        shaftLen: shaftLength * S,
        shaftW: 0.056 * S,
        shaftD: 0.076 * S,
        headW: headWidth * S,
        headH: 0.21 * S,
        headThickX: 0.068 * S,
        rPentagonOuter: 0.088 * S,
        rPentagonInner: 0.052 * S,
        rGauge: 0.036 * S,
        hasSafetyLanyard,
        hasTorqueGauge
    });

    const matPaintRed = makeMat('mat_wrench_paint', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.35, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_wrench_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_wrench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_wrench_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matGrip = makeMat('mat_wrench_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matLanyard = makeMat('mat_wrench_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matReflective = makeMat('mat_wrench_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wrench_paint) matByName.mat_wrench_paint.color.set(p.body);
        if (matByName.mat_wrench_steel) matByName.mat_wrench_steel.color.set(p.steel);
        if (matByName.mat_wrench_brass) matByName.mat_wrench_brass.color.set(p.brass);
        if (matByName.mat_wrench_iron) matByName.mat_wrench_iron.color.set(p.darkIron);
        if (matByName.mat_wrench_lanyard) matByName.mat_wrench_lanyard.color.set(p.lanyard);
        if (matByName.mat_wrench_beacon) {
            matByName.mat_wrench_beacon.color.set(g);
            setDayEmissive(matByName.mat_wrench_beacon, g, 0.32);
            setNightEmissive(matByName.mat_wrench_beacon, g, 1.45);
        }
    });

    // 1. Sculpted Ergonomic Knurled Grip at [0,0,0]
    const gripRes = buildSculptedWeaponGrip(
        { grip: matGrip, metal: matBrass, gem: matReflective },
        { scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'wrench_grip_assembly' }
    );
    animGroup.add(markNamedPart(gripRes.group));

    // Bottom Pry-Chisel Pommel Cap (Hydrant cap pry-bar tip at bottom of handle)
    const pryCapY = gripRes.pommelBottomY - 0.018 * S;
    const pryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.025 * S],
        [0.032 * S, 0.025 * S],
        [0.044 * S, -0.028 * S],
        [0.018 * S, -0.046 * S],
        [-0.018 * S, -0.046 * S],
        [-0.044 * S, -0.028 * S]
    ], 0.034 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const pryCapMesh = markNamedPart(makeMesh('wrench_pommel_pry_chisel', pryGeo, matSteel));
    pryCapMesh.position.set(0, pryCapY, 0);
    animGroup.add(pryCapMesh);
    pryGeo.dispose();

    // 2. Knurled Torque-Lock Collar Transition above Grip
    const collarY = gripRes.topY + 0.024 * S;
    const collarGeo = makeLatheProfile([
        [0, -0.032 * S],
        [0.038 * S, -0.032 * S],
        [0.048 * S, -0.016 * S],
        [0.048 * S, 0.016 * S],
        [0.040 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('wrench_ collar_lock', collarGeo, matBrass));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 3. Reinforced I-Beam / Box Handle Shaft with Recessed Fuller & High-Vis Decal
    const shaftBottomY = collarY + 0.020 * S;
    const shaftCenterY = shaftBottomY + L.shaftLen * 0.5;
    const shaftTopY = shaftBottomY + L.shaftLen;

    const shaftGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.shaftW, L.shaftLen, L.shaftD, 0.012 * S, { segments: 2, smoothness: 2.5, taper: 1.16, taperAnchor: 'bottom' }),
        0.12
    );
    const shaftMesh = markNamedPart(makeMesh('wrench_main_shaft', shaftGeo, matPaintRed));
    shaftMesh.position.set(0, shaftCenterY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Recessed Structural Channels on Left/Right Faces (+X / -X)
    const recessH = L.shaftLen * 0.72;
    const recessD = L.shaftD * 0.58;
    for (const [idx, sx] of [-1, 1].entries()) {
        const faceDir = sx > 0 ? '+x' : '-x';
        const recGeo = makeRecessedPanel(0.016 * S, recessH, recessD, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: faceDir });
        const recMesh = markNamedPart(makeMesh(`wrench_shaft_recess_${idx === 0 ? 'r' : 'l'}`, recGeo, matDarkIron));
        recMesh.position.set(sx * (L.shaftW * 0.5 + 0.001 * S), shaftCenterY, 0);
        animGroup.add(recMesh);
        recGeo.dispose();
    }

    // High-Vis Reflective Chevron & FD Spec Badge Decal on Shaft (+X outer face)
    const badgeMat = makeCanvasDecal('mat_wrench_fd_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2229';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);

        // High-vis diagonal hazard stripes
        ctx2d.fillStyle = glowHex;
        for (let y = 24; y < h - 90; y += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(20, y);
            ctx2d.lineTo(w - 20, y - 18);
            ctx2d.lineTo(w - 20, y + 4);
            ctx2d.lineTo(20, y + 22);
            ctx2d.closePath();
            ctx2d.fill();
        }

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FD-55', w * 0.5, h - 42, w - 32);
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.24 });

    mountSurfaceDecal('wrench_shaft_spec_decal', shaftMesh, badgeMat, [0.044 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side Grip Bumper Ribs along -Z Spine of Shaft
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 1.14, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < 3; i++) {
        const ribY = shaftBottomY + L.shaftLen * (0.24 + i * 0.24);
        const ribMesh = makeMesh(`wrench_spine_rib_${i + 1}`, ribGeo, matBrass);
        ribMesh.position.set(0, ribY, -L.shaftD * 0.50);
        animGroup.add(ribMesh);
    }
    ribGeo.dispose();

    // 4. Heavy Neck Gusset Collar & Articulated Rotary Valve-Ratchet Ring (`ring_1_pivot`)
    const neckY = shaftTopY + 0.012 * S;
    const neckGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.headThickX * 0.94, 0.068 * S, L.shaftD * 1.38, 0.014 * S, 2, 2.5),
        0.14
    );
    const neckMesh = markNamedPart(makeMesh('wrench_neck_gusset', neckGeo, matDarkIron));
    neckMesh.position.set(0, neckY, 0);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    // Articulated Torque Adjuster Ring (`ring_1_pivot`)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, neckY - 0.024 * S, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));
    const cogPts = K.makeCogPoints(8, 0.054 * S, 0.044 * S, 0.45);
    const adjustRingGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(cogPts, 0.026 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 2 }),
        0.12
    );
    const adjustRingMesh = markNamedPart(makeMesh('wrench_torque_adjust_ring', adjustRingGeo, matBrass));
    ringPivot.add(adjustRingMesh);
    adjustRingGeo.dispose();

    // 5. Dual-Function Hydrant Wrench Head (+Y top: Pentagon Valve Box + Curved Spanner Hook + Strike Hammer Lug)
    const headCenterY = neckY + 0.105 * S;
    const headGroup = markNamedPart(makeGroup('wrench_head_assembly'));
    headGroup.position.set(0, headCenterY, 0);
    animGroup.add(headGroup);

    // Pentagon Socket Box Outer Frame with 5-Sided Inner Hydrant Nut Cutout (`holes`)
    const outerPts = [
        [-0.088 * S, -0.082 * S],
        [0.078 * S, -0.082 * S],
        [0.105 * S, -0.018 * S],
        [0.088 * S, 0.078 * S],
        [0.0, 0.106 * S],
        [-0.088 * S, 0.078 * S],
        [-0.108 * S, 0.0]
    ];
    const pentagonHole = [];
    for (let i = 0; i < 5; i++) {
        const ang = (i * 2 * Math.PI) / 5 - Math.PI * 0.5;
        pentagonHole.push([
            Math.cos(ang) * L.rPentagonInner,
            Math.sin(ang) * L.rPentagonInner + 0.008 * S
        ]);
    }

    const headBoxGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(outerPts, L.headThickX, 0.012 * S, {
            axis: 'x',
            cornerRadius: 0.010 * S,
            bevelSegments: 2,
            holes: [pentagonHole]
        }),
        0.15
    );
    const headBoxMesh = markNamedPart(makeMesh('wrench_pentagon_box_head', headBoxGeo, matSteel));
    headGroup.add(headBoxMesh);
    headBoxGeo.dispose();

    // Recessed Brass Pentagon Collar Sleeve Inside the Head
    const brassSleeveHole = pentagonHole.map(([px, py]) => [px * 0.88, py]);
    const brassOuterPts = pentagonHole.map(([px, py]) => [px * 1.24, py]);
    const sleeveGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(brassOuterPts, L.headThickX * 1.08, 0.006 * S, {
            axis: 'x',
            cornerRadius: 0.004 * S,
            bevelSegments: 2,
            holes: [brassSleeveHole]
        }),
        0.12
    );
    const sleeveMesh = markNamedPart(makeMesh('wrench_pentagon_brass_liner', sleeveGeo, matBrass));
    headGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    // Forward (+Z) Curved Hose-Coupling Spanner Hook Jaw (Pin-Lug Hook)
    const hookZOffset = 0.068 * S;
    const hookPts = [
        [0.0, -0.058 * S],
        [L.headW * 0.44, -0.048 * S],
        [L.headW * 0.62, 0.012 * S],
        [L.headW * 0.54, 0.088 * S],
        [L.headW * 0.24, 0.118 * S],
        [L.headW * 0.14, 0.082 * S],
        [L.headW * 0.34, 0.064 * S],
        [L.headW * 0.36, 0.018 * S],
        [L.headW * 0.22, -0.012 * S],
        [0.0, -0.010 * S]
    ];
    const spannerHookGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(hookPts, L.headThickX * 0.78, 0.010 * S, {
            axis: 'x',
            cornerRadius: 0.008 * S,
            bevelSegments: 2
        }),
        0.15
    );
    const spannerHookMesh = markNamedPart(makeMesh('wrench_spanner_claw_hook', spannerHookGeo, matPaintRed));
    spannerHookMesh.position.set(0, 0.008 * S, hookZOffset);
    headGroup.add(spannerHookMesh);
    spannerHookGeo.dispose();

    // Hardened Steel Spanner Tooth Tip Insert on Hook Tip
    const toothGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.headThickX * 0.84, 0.036 * S, 0.042 * S, 0.007 * S, 2, 2.5),
        0.14
    );
    const toothMesh = markNamedPart(makeMesh('wrench_spanner_tooth_insert', toothGeo, matSteel));
    toothMesh.position.set(0, 0.092 * S, hookZOffset + L.headW * 0.20);
    headGroup.add(toothMesh);
    toothGeo.dispose();

    // Rear (-Z) Heavy Knurled Hammer / Storz Lug Striker Head
    const hammerPts = [
        [0.0, -0.048 * S],
        [-L.headW * 0.42, -0.036 * S],
        [-L.headW * 0.48, 0.042 * S],
        [-L.headW * 0.36, 0.068 * S],
        [0.0, 0.048 * S]
    ];
    const hammerGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(hammerPts, L.headThickX * 0.84, 0.010 * S, {
            axis: 'x',
            cornerRadius: 0.008 * S,
            bevelSegments: 2
        }),
        0.14
    );
    const hammerMesh = markNamedPart(makeMesh('wrench_rear_hammer_lug', hammerGeo, matDarkIron));
    hammerMesh.position.set(0, 0, -0.064 * S);
    headGroup.add(hammerMesh);
    hammerGeo.dispose();

    // Strike Face Plate on Rear Hammer Lug
    const strikeCapGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.headThickX * 0.90, 0.068 * S, 0.024 * S, 0.006 * S, 2, 2.5),
        0.14
    );
    const strikeCapMesh = markNamedPart(makeMesh('wrench_strike_face_cap', strikeCapGeo, matBrass));
    strikeCapMesh.position.set(0, 0.008 * S, -0.064 * S - L.headW * 0.44);
    headGroup.add(strikeCapMesh);
    strikeCapGeo.dispose();

    // 6. Heavy-Duty Cheek Bolsters & Domed Rivets on Head
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [idx, sx] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'r' : 'l';
        const cheekGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.018 * S, 0.068 * S, 0.115 * S, 0.006 * S, 2, 2.4),
            0.12
        );
        const cheekPlate = markNamedPart(makeMesh(`wrench_cheek_plate_${sideTag}`, cheekGeo, matPaintRed));
        cheekPlate.position.set(sx * (L.headThickX * 0.5 + 0.004 * S), -0.032 * S, 0.012 * S);
        headGroup.add(cheekPlate);
        cheekGeo.dispose();

        for (const [rIdx, rz] of [-0.032 * S, 0.052 * S].entries()) {
            const riv = makeMesh(`wrench_head_rivet_${sideTag}_${rIdx + 1}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.headThickX * 0.5 + 0.012 * S), -0.032 * S, rz);
            headGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 7. `core_pivot` Luminous Hydrant Beacon Core & Optional Side Torque-Pressure Gauge
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, neckY + 0.012 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.16);
    for (const [idx, sx] of [-1, 1].entries()) {
        const coreGem = makeMesh(`wrench_beacon_core_${idx === 0 ? 'r' : 'l'}`, coreGemGeo, matReflective, false);
        coreGem.position.set(sx * (L.headThickX * 0.48 + 0.008 * S), 0, 0);
        corePivot.add(coreGem);
    }
    coreGemGeo.dispose();

    // Structure Knob 1: Asymmetric Side Hydraulic Torque/Water-Pressure Gauge (`hasTorqueGauge`)
    if (L.hasTorqueGauge) {
        const gaugeGroup = markNamedPart(makeGroup('wrench_torque_gauge_pod'));
        gaugeGroup.position.set(L.shaftW * 0.5 + 0.022 * S, shaftBottomY + L.shaftLen * 0.68, 0.018 * S);
        animGroup.add(gaugeGroup);

        // Brass Gauge Housing Cylinder oriented along +X (`rotation.z = -Math.PI * 0.5` maps lathe +Y -> +X)
        const gaugeCaseGeo = makeLatheProfile([
            [0, -0.018 * S],
            [L.rGauge, -0.018 * S],
            [L.rGauge * 1.06, 0.008 * S],
            [L.rGauge, 0.018 * S],
            [0, 0.018 * S]
        ], 18);
        const gaugeCaseMesh = markNamedPart(makeMesh('wrench_gauge_housing', gaugeCaseGeo, matBrass));
        gaugeCaseMesh.rotation.z = -Math.PI * 0.5;
        gaugeGroup.add(gaugeCaseMesh);
        gaugeCaseGeo.dispose();

        // Circular Pressure Dial Decal on +X Face of Gauge Housing
        const dialMat = makeCanvasDecal('mat_wrench_gauge_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const rad = w * 0.45;
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx2d.fill();

            ctx2d.strokeStyle = '#2E333B';
            ctx2d.lineWidth = 10;
            ctx2d.stroke();

            // Red High-Pressure Arc Zone
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.15, Math.PI * 0.35);
            ctx2d.stroke();

            // Tick marks
            ctx2d.strokeStyle = '#2E333B';
            ctx2d.lineWidth = 5;
            for (let a = -210; a <= 30; a += 30) {
                const r = (a * Math.PI) / 180;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(r) * rad * 0.62, cy + Math.sin(r) * rad * 0.62);
                ctx2d.lineTo(cx + Math.cos(r) * rad * 0.86, cy + Math.sin(r) * rad * 0.86);
                ctx2d.stroke();
            }

            // Needle
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.42);
            ctx2d.stroke();

            ctx2d.fillStyle = '#2E333B';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PSI', cx, cy + rad * 0.45, rad);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.10 });

        const dialDiameter = L.rGauge * 2 * 0.86;
        mountSurfaceDecal('wrench_gauge_dial_face', gaugeCaseMesh, dialMat, [dialDiameter, dialDiameter], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gaugeGroup
        });
    }

    // 8. Structure Knob 2: Skinned Safety Lanyard Tassel (`hasSafetyLanyard`)
    if (L.hasSafetyLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const lanyardRing = markNamedPart(makeMesh('wrench_pommel_lanyard_ring', ringGeo, matBrass));
        lanyardRing.position.set(0, pryCapY - 0.022 * S, 0);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pryCapY - 0.028 * S, 0], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('wrench_safety_lanyard', [
            [0, 0, 0],
            [0.008 * S, -0.065 * S, -0.010 * S],
            [0.014 * S, -0.135 * S, -0.018 * S]
        ], [0.014 * S, 0.020 * S, 0.009 * S], matLanyard, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            profile: 'ribbon',
            aspect: 0.35
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 9. Sockets & Analytical Physics Collider
    const tipTopY = headCenterY + 0.118 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.092 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider(animGroup, {
        name: 'col_wrench_main',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'equipment'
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