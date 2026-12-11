// Asset: metal_pliers_item | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated vinyl-chibi forged steel combination pliers item with stepped lap-joint hinge, serrated jaws, wire cutters, molded rubber grips, and return leaf springs.
// Rig: handheld_showcase + zeroed dual-jaw hinge pivots (jaw_l_pivot / jaw_r_pivot) with pickup_center & tool sockets.

export const meta = {
    id: 'metal_pliers_item',
    name: 'Metal Pliers Item',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'handheld_tool', 'articulated_hinge'],
    sceneTags: ['pliers', 'tool', 'metal', 'workshop', 'crafting', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'industrial_red', options: ['industrial_red', 'workshop_amber', 'cobalt_pro', 'forged_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jawLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        openAmount: { type: 'number', group: 'proportion', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        hasGripSleeves: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Pro Pliers', values: { finish: 'industrial_red', accentColor: '', jawLength: 1.0, openAmount: 0.25, hasGripSleeves: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stubby Bare Pliers', values: { finish: 'workshop_amber', accentColor: '', jawLength: 0.80, openAmount: 0.05, hasGripSleeves: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Long-Nose Pro Pliers', values: { finish: 'cobalt_pro', accentColor: '', jawLength: 1.25, openAmount: 0.70, hasGripSleeves: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'High-Vis Night Pliers', values: { finish: 'cobalt_pro', accentColor: '#00E5FF', jawLength: 1.05, openAmount: 0.40, hasGripSleeves: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forged Brasssmith Pliers', values: { finish: 'forged_brass', accentColor: '#FF9E2C', jawLength: 0.88, openAmount: 0.55, hasGripSleeves: false, nightMode: false, scale: 1.08 } }
    },
    relatedAssets: ['forged_claw_hammer', 'adjustable_steel_wrench', 'workshop_toolbox_chest', 'brass_precision_caliper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        mountPivotAtLocal, makeOffsetGroup, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['industrial_red', 'workshop_amber', 'cobalt_pro', 'forged_brass'], 'industrial_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jawLength = clamp(options.jawLength, 0.78, 1.28, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const hasGripSleeves = options.hasGripSleeves !== undefined ? Boolean(options.hasGripSleeves) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, jawLength, openAmount, hasGripSleeves, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        industrial_red: { grip: '#C93B4B', steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        workshop_amber: { grip: '#D9822B', steel: '#B2BECB', iron: '#343B44', brass: '#E0AE52', glow: '#FFD166' },
        cobalt_pro: { grip: '#2F6FD6', steel: '#C2CDD9', iron: '#2F3640', brass: '#C8B078', glow: '#00E5FF' },
        forged_brass: { grip: '#6E4726', steel: '#C9A86A', iron: '#3F3A36', brass: '#E6B84C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.industrial_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pivotY: 0.265 * S,
        rJoint: 0.044 * S,
        jointHalfD: 0.022 * S,
        cheekGap: 0.003 * S,
        rPin: 0.020 * S,
        jawH: 0.165 * jawLength * S,
        jawD: 0.036 * S,
        jawGap: 0.004 * S,
        handleH: 0.255 * S,
        handleSpreadX: 0.088 * S,
        rHandle: 0.014 * S,
        rGrip: 0.021 * S,
        openRad: (0.02 + openAmount * 0.32)
    });

    const matSteel = makeMat('mat_pliers_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matIron = makeMat('mat_pliers_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBrass = makeMat('mat_pliers_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_pliers_grip', 'primary_surface', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matGripTrim = makeMat('mat_pliers_grip_trim', 'cloth_accent', {
        color: '#2B3038', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_pliers_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('decal_pliers_medallion', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CR-V', w * 0.5, h * 0.41, w * 0.62);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.13)}px monospace`;
        ctx.fillText('6150', w * 0.5, h * 0.62, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.industrial_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pliers_steel) matByName.mat_pliers_steel.color.set(p.steel);
        if (matByName.mat_pliers_iron) matByName.mat_pliers_iron.color.set(p.iron);
        if (matByName.mat_pliers_brass) matByName.mat_pliers_brass.color.set(p.brass);
        if (matByName.mat_pliers_grip) matByName.mat_pliers_grip.color.set(p.grip);
        if (matByName.mat_pliers_glow) {
            matByName.mat_pliers_glow.color.set(g);
            setDayEmissive(matByName.mat_pliers_glow, g, 0.18);
            setNightEmissive(matByName.mat_pliers_glow, g, 1.35);
        }
    });

    // Central box-joint pivot pin & rear hex locknut (stationary on animGroup)
    const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.jointHalfD - 0.008 * S], [L.rPin * 0.92, -L.jointHalfD - 0.008 * S],
        [L.rPin * 0.92, L.jointHalfD + 0.004 * S], [L.rPin * 1.18, L.jointHalfD + 0.005 * S],
        [L.rPin * 1.14, L.jointHalfD + 0.012 * S], [L.rPin * 0.82, L.jointHalfD + 0.015 * S],
        [0, L.jointHalfD + 0.015 * S]
    ], 16));
    pinGeo.rotateX(Math.PI * 0.5);
    const pivotPinMesh = markNamedPart(makeMesh('pliers_pivot_pin', pinGeo, matBrass));
    pivotPinMesh.position.set(0, L.pivotY, 0);
    animGroup.add(pivotPinMesh);
    pinGeo.dispose();

    mountSurfaceDecal('pliers_pivot_badge', pivotPinMesh, decalFrontMat, [L.rPin * 1.48, L.rPin * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004, parent: animGroup
    });

    const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPin * 0.72, 0], [L.rPin * 1.32, 0], [L.rPin * 1.32, 0.005 * S], [L.rPin * 0.72, 0.005 * S]
    ], 14));
    washerGeo.rotateX(Math.PI * 0.5);
    const washerMesh = makeMesh('pliers_back_washer', washerGeo, matSteel);
    washerMesh.position.set(0, L.pivotY, -L.jointHalfD - 0.005 * S);
    animGroup.add(washerMesh);
    washerGeo.dispose();

    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * L.rPin * 1.06, Math.sin(a) * L.rPin * 1.06]);
    }
    const hexNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }));
    const hexNutMesh = markNamedPart(makeMesh('pliers_back_hex_nut', hexNutGeo, matIron));
    hexNutMesh.position.set(0, L.pivotY, -L.jointHalfD - 0.010 * S);
    animGroup.add(hexNutMesh);
    hexNutGeo.dispose();

    // Articulated zeroed left/right jaw-handle halves
    const sides = [
        { tag: 'l', sgn: 1, zSign: 1, rotSign: -1, limits: [-28, 0] },
        { tag: 'r', sgn: -1, zSign: -1, rotSign: 1, limits: [0, 28] }
    ];

    const cheekThick = L.jointHalfD - L.cheekGap;

    for (const side of sides) {
        const { tag, sgn, zSign, rotSign, limits } = side;
        const jawPivot = mountPivotAtLocal(`jaw_${tag}_pivot`, animGroup, [0, L.pivotY, 0], {
            role: 'hinge_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: limits }, defaultOpenRatio: openAmount
        });
        const jawOffset = makeOffsetGroup(jawPivot, `jaw_${tag}_offset`, { rot: [0, 0, rotSign * L.openRad] });

        // Stepped lap-joint forged cheek disc (non-overlapping in Z across the center plane)
        const cheekPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            cheekPts.push([Math.cos(a) * L.rJoint, Math.sin(a) * L.rJoint]);
        }
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, cheekThick, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const cheekMesh = makeMesh(`pliers_cheek_${tag}`, cheekGeo, matSteel);
        cheekMesh.position.set(0, 0, zSign * (L.cheekGap + cheekThick * 0.5));
        jawOffset.add(cheekMesh);
        cheekGeo.dispose();

        // Sculpted jaw body (+X for left half, -X for right half)
        const xIn = sgn * L.jawGap;
        const xCutter = sgn * (L.jawGap + 0.012 * S);
        const xOuterBase = sgn * (L.rJoint * 0.96);
        const xOuterMid = sgn * (L.rJoint * 0.86);
        const xTipOut = sgn * (0.015 * S);
        const rawJawPts = [
            [xIn, L.rJoint * 0.58],
            [xCutter, L.rJoint * 0.82],
            [xCutter, L.jawH * 0.34],
            [xIn, L.jawH * 0.44],
            [xIn, L.jawH * 0.98],
            [xTipOut, L.jawH],
            [xOuterMid, L.jawH * 0.58],
            [xOuterBase, L.rJoint * 0.54]
        ];
        const jawPts = sgn > 0 ? rawJawPts : [...rawJawPts].reverse();
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, L.jawD, 0.004 * S, {
            axis: 'z', cornerRadius: 0.003 * S, cornerSegments: 2, bevelSegments: 2
        }));
        const jawMesh = markNamedPart(makeMesh(`pliers_jaw_${tag}`, jawGeo, matSteel));
        jawOffset.add(jawMesh);
        jawGeo.dispose();

        // Transition collar bridging stepped cheek to centered jaw root
        const jawBridgeGeo = makeTaperedTube([
            [sgn * L.rJoint * 0.36, L.rJoint * 0.30, zSign * (L.cheekGap + cheekThick * 0.45)],
            [sgn * L.rJoint * 0.48, L.rJoint * 0.72, 0]
        ], [0.016 * S, 0.017 * S], 6, 8, { profile: 'rect', aspect: 0.85 });
        jawOffset.add(makeMesh(`pliers_jaw_bridge_${tag}`, jawBridgeGeo, matSteel));
        jawBridgeGeo.dispose();

        // Hardened dark-iron wire cutter shear blade in the throat
        const cutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.jawH * 0.24, L.jawD * 0.62, 0.002 * S, 1, 2.6));
        const cutterMesh = makeMesh(`pliers_cutter_${tag}`, cutterGeo, matIron);
        cutterMesh.position.set(sgn * (L.jawGap + 0.007 * S), L.jawH * 0.24, 0);
        jawOffset.add(cutterMesh);
        cutterGeo.dispose();

        // Serrated inner gripping teeth strip along the upper jaw flat
        for (let ti = 0; ti < 4; ti++) {
            const ty = L.jawH * (0.50 + ti * 0.115);
            const toothGeo = makeRoundedBox(0.006 * S, 0.012 * S, L.jawD * 0.78, 0.0015 * S, 1, 2.4);
            const toothMesh = makeMesh(`pliers_tooth_${tag}_${ti + 1}`, toothGeo, matIron);
            toothMesh.position.set(sgn * (L.jawGap + 0.002 * S), ty, 0);
            jawOffset.add(toothMesh);
            toothGeo.dispose();
        }

        // Crossed ergonomic handle shank (sweeps to -sgn side below pivot)
        const hSgn = -sgn;
        const handlePts = [
            [hSgn * L.rJoint * 0.30, -L.rJoint * 0.32, zSign * (L.cheekGap + cheekThick * 0.42)],
            [hSgn * L.rJoint * 0.68, -L.rJoint * 0.92, 0],
            [hSgn * L.handleSpreadX * 0.82, -L.handleH * 0.44, 0],
            [hSgn * L.handleSpreadX * 1.02, -L.handleH * 0.76, 0],
            [hSgn * L.handleSpreadX * 0.94, -L.handleH, 0]
        ];
        const shankGeo = makeTaperedTube(handlePts, [
            L.rHandle * 1.05, L.rHandle * 1.0, L.rHandle * 0.94, L.rHandle * 0.90, L.rHandle * 0.86
        ], 14, 10, { profile: 'rect', aspect: 0.78, squareness: 0.55 });
        jawOffset.add(markNamedPart(makeMesh(`pliers_shank_${tag}`, shankGeo, matSteel)));
        shankGeo.dispose();

        // Curved twin-leaf tension return spring anchored on inner handle face
        const springPts = [
            [hSgn * L.handleSpreadX * 0.64, -L.handleH * 0.36, 0],
            [hSgn * L.handleSpreadX * 0.32, -L.handleH * 0.46, 0],
            [hSgn * 0.006 * S, -L.handleH * 0.55, 0]
        ];
        const springGeo = makeTaperedTube(springPts, [0.005 * S, 0.0045 * S, 0.004 * S], 10, 6, {
            profile: 'strap', aspect: 1.9, normalHint: [0, 0, 1]
        });
        jawOffset.add(makeMesh(`pliers_return_spring_${tag}`, springGeo, matIron));
        springGeo.dispose();

        if (hasGripSleeves) {
            // Thick molded ergonomic vinyl-rubber grip sleeve
            const sleevePts = [
                [hSgn * L.handleSpreadX * 0.52, -L.handleH * 0.23, 0],
                [hSgn * L.handleSpreadX * 0.82, -L.handleH * 0.44, 0],
                [hSgn * L.handleSpreadX * 1.02, -L.handleH * 0.76, 0],
                [hSgn * L.handleSpreadX * 0.94, -L.handleH * 0.99, 0]
            ];
            const sleeveGeo = makeTaperedTube(sleevePts, [
                L.rGrip * 0.96, L.rGrip * 1.08, L.rGrip * 1.04, L.rGrip * 0.94
            ], 14, 12, { profile: 'round' });
            jawOffset.add(markNamedPart(makeMesh(`pliers_grip_sleeve_${tag}`, sleeveGeo, matGrip)));
            sleeveGeo.dispose();

            // Flared finger-guard slip-stop bolster at top of grip
            const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.044 * S, 0.007 * S, 2, 2.3));
            const bolsterMesh = makeMesh(`pliers_grip_bolster_${tag}`, bolsterGeo, matGripTrim);
            bolsterMesh.position.set(hSgn * L.handleSpreadX * 0.54, -L.handleH * 0.23, 0);
            bolsterMesh.rotation.z = hSgn * 0.34;
            jawOffset.add(bolsterMesh);
            bolsterGeo.dispose();

            // Localized high-vis safety collar right below bolster (nightMode accent)
            const glowRingGeo = makeRoundedBox(0.044 * S, 0.011 * S, 0.042 * S, 0.004 * S, 2, 2.3);
            const glowRingMesh = makeMesh(`pliers_hivis_ring_${tag}`, glowRingGeo, matGlow);
            glowRingMesh.position.set(hSgn * L.handleSpreadX * 0.62, -L.handleH * 0.30, 0);
            glowRingMesh.rotation.z = hSgn * 0.28;
            jawOffset.add(glowRingMesh);
            glowRingGeo.dispose();

            // Anti-slip dark tactile grip ribs
            for (const [ri, fracX, fracY, tilt] of [
                [1, 0.86, 0.48, 0.16],
                [2, 0.98, 0.64, 0.06],
                [3, 1.00, 0.80, -0.06]
            ]) {
                const ribGeo = makeRoundedBox(0.045 * S, 0.012 * S, 0.045 * S, 0.004 * S, 1, 2.3);
                const ribMesh = makeMesh(`pliers_grip_rib_${tag}_${ri}`, ribGeo, matGripTrim);
                ribMesh.position.set(hSgn * L.handleSpreadX * fracX, -L.handleH * fracY, 0);
                ribMesh.rotation.z = hSgn * tilt;
                jawOffset.add(ribMesh);
                ribGeo.dispose();
            }

            // Rounded heavy-duty butt end-cap resting flat on y = 0
            const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.042 * S, 0.007 * S, 2, 2.3));
            const endCapMesh = makeMesh(`pliers_grip_endcap_${tag}`, endCapGeo, matGripTrim);
            endCapMesh.position.set(hSgn * L.handleSpreadX * 0.94, -L.handleH, 0);
            jawOffset.add(endCapMesh);
            endCapGeo.dispose();
        } else {
            // Bare forged-steel workshop handle ribs & brass alignment rivets
            const spinePts = [
                [hSgn * L.handleSpreadX * 0.62, -L.handleH * 0.28, 0],
                [hSgn * L.handleSpreadX * 0.98, -L.handleH * 0.62, 0],
                [hSgn * L.handleSpreadX * 1.04, -L.handleH * 0.90, 0]
            ];
            const spineGeo = makeTaperedTube(spinePts, 0.007 * S, 10, 6, { profile: 'strap', aspect: 1.5 });
            jawOffset.add(makeMesh(`pliers_bare_spine_${tag}`, spineGeo, matIron));
            spineGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
            for (const [rv, fx, fy] of [[1, 0.78, 0.42], [2, 0.98, 0.72]]) {
                for (const rz of [-1, 1]) {
                    const rivet = makeMesh(`pliers_bare_rivet_${tag}_${rv}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                    rivet.position.set(hSgn * L.handleSpreadX * fx, -L.handleH * fy, rz * L.rHandle * 0.85);
                    jawOffset.add(rivet);
                }
            }
            rivetGeo.dispose();
        }

        // Subtle hero asymmetry: brass lanyard hang-ring on the right handle heel
        if (tag === 'l') {
            const loopGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 16);
            const loopMesh = makeMesh('pliers_lanyard_ring', loopGeo, matBrass);
            loopMesh.position.set(hSgn * (L.handleSpreadX * 0.94 + 0.022 * S), -L.handleH + 0.014 * S, 0);
            jawOffset.add(loopMesh);
            loopGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.pivotY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.pivotY * 0.48, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_pliers_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}