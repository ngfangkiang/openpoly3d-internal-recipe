// Asset: forceps_tweezers | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical precision surgical forceps tweezers with articulated spring jaws & optional calibration stand.

export const meta = {
    id: 'forceps_tweezers',
    name: 'Clinical Precision Forceps Tweezers',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'clinical_instrument', 'precision_tool'],
    sceneTags: ['science', 'lab', 'medical', 'forceps', 'tweezers', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_steel', options: ['clinical_steel', 'titanium_cobalt', 'micro_gold'] },
        bladeLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        tipStyle: { type: 'select', group: 'structure', default: 'straight', options: ['straight', 'curved', 'serrated_clamp'] },
        hasCalibrationStand: { type: 'boolean', group: 'structure', default: true },
        jawSpread: { type: 'number', group: 'state', default: 0.5, min: 0.15, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Clinical 316L Forceps',
            values: { colorway: 'clinical_steel', bladeLength: 1.05, scale: 1.0, tipStyle: 'straight', hasCalibrationStand: true, jawSpread: 0.5, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bench Tweezers',
            values: { colorway: 'clinical_steel', bladeLength: 0.85, scale: 0.85, tipStyle: 'straight', hasCalibrationStand: false, jawSpread: 0.35, nightMode: false }
        },
        grand_max: {
            label: 'Serrated Clamp Showcase',
            values: { colorway: 'micro_gold', bladeLength: 1.25, scale: 1.18, tipStyle: 'serrated_clamp', hasCalibrationStand: true, jawSpread: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Night Telemetry Lab',
            values: { colorway: 'titanium_cobalt', bladeLength: 1.1, scale: 1.0, tipStyle: 'curved', hasCalibrationStand: true, jawSpread: 0.75, nightMode: true }
        },
        alt_silhouette: {
            label: 'Curved Micro-Dissector',
            values: { colorway: 'titanium_cobalt', bladeLength: 0.95, scale: 1.05, tipStyle: 'curved', hasCalibrationStand: false, jawSpread: 0.25, nightMode: false }
        }
    },
    relatedAssets: ['lab_pipette_dispenser', 'surgical_scalpel_holder', 'optical_magnifying_loupe', 'petri_dish_specimen_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_steel', 'titanium_cobalt', 'micro_gold'], 'clinical_steel');
    const bladeLength = clamp(options.bladeLength, 0.85, 1.25, 1.05);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const tipStyle = pick(options.tipStyle, ['straight', 'curved', 'serrated_clamp'], 'straight');
    const hasCalibrationStand = options.hasCalibrationStand !== undefined ? Boolean(options.hasCalibrationStand) : true;
    const jawSpread = clamp(options.jawSpread, 0.15, 1.0, 0.5);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, bladeLength, scale: S, tipStyle, hasCalibrationStand, jawSpread, nightMode });

    const PALETTES = {
        clinical_steel: {
            steel: '#C8D3DE',
            enamel: '#EFF4F8',
            silicone: '#2E6B9E',
            plinth: '#232933',
            recess: '#343D4B',
            glow: '#00E5FF',
            code: '316L-SS'
        },
        titanium_cobalt: {
            steel: '#94A6BC',
            enamel: '#DCE6F2',
            silicone: '#2F6FD6',
            plinth: '#1E2430',
            recess: '#2B3548',
            glow: '#38BDF8',
            code: 'TI-6AL4V'
        },
        micro_gold: {
            steel: '#D4A857',
            enamel: '#F5EFE6',
            silicone: '#3B6E5C',
            plinth: '#292420',
            recess: '#3E362F',
            glow: '#FF9E2C',
            code: 'AU-MICRO'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_steel;

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const totalLen = bladeLength * S;
    const L = strictLayout({
        S,
        totalLen,
        halfLen: totalLen * 0.5,
        shankLen: totalLen * 0.72,
        tipLen: totalLen * 0.28,
        shankH: 0.088 * S,
        shankThick: 0.028 * S,
        heelHalfW: 0.036 * S,
        spreadRad: (0.045 + jawSpread * 0.115),
        tiltX: hasCalibrationStand ? -0.15 : 0.0,
        plinthW: 0.74 * S,
        plinthH: 0.14 * S,
        plinthD: Math.max(0.92 * S, totalLen * 0.96),
        forcepsY: hasCalibrationStand ? (0.14 * S + 0.24 * S) : (0.088 * S * 0.5 + 0.012 * S),
        rLoop: 0.042 * S,
        rPin: 0.011 * S,
        rDish: 0.135 * S,
        rOrb: 0.036 * S,
        hasCalibrationStand
    });

    const matSteel = makeMat('mat_forceps_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matEnamel = makeMat('mat_forceps_enamel', 'primary_surface', {
        color: pal.enamel,
        roughness: 0.36,
        metalness: 0.10,
        hdrClearcoat: 0.65
    });
    const matSilicone = makeMat('mat_forceps_silicone', 'secondary_trim', {
        color: pal.silicone,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_forceps_plinth', 'secondary_trim', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matRecess = makeMat('mat_forceps_recess', 'secondary_trim', {
        color: pal.recess,
        roughness: 0.66,
        metalness: 0.18
    });
    const matGlass = makeMat('mat_forceps_glass', 'glass_clear', {
        color: '#A5E6FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.38,
        depthWrite: false
    });
    const matGlow = makeMat('mat_forceps_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.10,
        metalness: 0.08,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_steel;
        if (matByName.mat_forceps_steel) matByName.mat_forceps_steel.color.set(p.steel);
        if (matByName.mat_forceps_enamel) matByName.mat_forceps_enamel.color.set(p.enamel);
        if (matByName.mat_forceps_silicone) matByName.mat_forceps_silicone.color.set(p.silicone);
        if (matByName.mat_forceps_plinth) matByName.mat_forceps_plinth.color.set(p.plinth);
        if (matByName.mat_forceps_recess) matByName.mat_forceps_recess.color.set(p.recess);
        if (matByName.mat_forceps_glow) {
            matByName.mat_forceps_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_forceps_glow, p.glow, 0.35);
            setNightEmissive(matByName.mat_forceps_glow, p.glow, 1.50);
        }
    });

    // ---- 1. Forceps Root Assembly & Presentation Tilt Sink ----
    const forcepsPivot = markNamedPart(mountPivotAtLocal('forceps_root_pivot', animGroup, [0, L.forcepsY, 0], {
        role: 'instrument_root',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-20, 20], y: [-45, 45] }
    }));
    const forcepsPose = makeOffsetGroup(forcepsPivot, 'forceps_pose_offset', { rot: [L.tiltX, 0, 0], pos: [0, 0, 0] });

    // ---- 2. Rear Welded Spring Heel & Calibration Cap ----
    const heelZ = -L.halfLen;
    const heelArchPts = [
        [L.heelHalfW, 0, heelZ + 0.045 * S],
        [L.heelHalfW * 0.92, 0, heelZ - 0.015 * S],
        [0, 0, heelZ - 0.048 * S],
        [-L.heelHalfW * 0.92, 0, heelZ - 0.015 * S],
        [-L.heelHalfW, 0, heelZ + 0.045 * S]
    ];
    const heelBridgeGeo = makeTaperedTube(heelArchPts, L.shankH * 0.44, 16, 10, {
        profile: 'strap',
        aspect: 0.42,
        widthHint: [0, 1, 0],
        capEnds: true
    });
    const heelBridge = markNamedPart(makeMesh('forceps_heel_bridge', heelBridgeGeo, matSteel));
    forcepsPose.add(heelBridge);

    const heelCap = markNamedPart(makeMesh(
        'forceps_heel_cap',
        makeRoundedBox(L.heelHalfW * 2.35, L.shankH * 1.12, 0.088 * S, 0.018 * S, 2, roleProfile.smoothness),
        matEnamel
    ));
    heelCap.position.set(0, 0, heelZ - 0.008 * S);
    forcepsPose.add(heelCap);

    const heelLedBand = makeMesh(
        'forceps_heel_led_band',
        makeRoundedBox(L.heelHalfW * 2.46, L.shankH * 0.24, 0.024 * S, 0.006 * S, 2, 2.4),
        matGlow,
        false
    );
    heelLedBand.position.set(0, 0, heelZ - 0.036 * S);
    forcepsPose.add(heelLedBand);

    const heelLoopGeo = new THREE.TorusGeometry(L.rLoop, 0.010 * S, 8, 20);
    const heelLoop = markNamedPart(makeMesh('forceps_heel_loop', heelLoopGeo, matSteel));
    heelLoop.rotation.x = Math.PI * 0.5;
    heelLoop.position.set(0, 0, heelZ - 0.072 * S);
    forcepsPose.add(heelLoop);
    heelLoopGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const rivet = makeMesh(`forceps_heel_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
        rivet.position.set(sgn * (L.heelHalfW * 1.16), 0, heelZ - 0.005 * S);
        forcepsPose.add(rivet);
    }
    rivetGeo.dispose();

    // ---- 3. Articulated Left (+X) & Right (-X) Spring Jaws ----
    const shankPts2D = [
        [0, -L.shankH * 0.48],
        [L.shankLen * 0.45, -L.shankH * 0.52],
        [L.shankLen * 0.85, -L.shankH * 0.36],
        [L.shankLen, -L.shankH * 0.24],
        [L.shankLen, L.shankH * 0.24],
        [L.shankLen * 0.85, L.shankH * 0.36],
        [L.shankLen * 0.45, L.shankH * 0.52],
        [0, L.shankH * 0.48]
    ];
    const shankGeoBase = bakeConvexEdgeHighlight(
        makeBeveledExtrude(shankPts2D, L.shankThick, 0.005 * S, {
            axis: 'x',
            cornerRadius: 0.012 * S,
            bevelSegments: 2,
            smoothBevel: true
        }),
        0.12
    );

    const serrationGeo = makeRoundedBox(0.012 * S, L.shankH * 0.36, 0.014 * S, 0.003 * S, 2, 2.4);
    const gripRibGeo = makeRoundedBox(0.010 * S, L.shankH * 0.78, 0.016 * S, 0.003 * S, 2, 2.5);
    const badgeGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.008 * S, 10);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, forcepsPose, [sgn * L.heelHalfW, 0, heelZ], {
            role: 'jaw_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-3, 14] : [-14, 3] }
        }));
        const jawOffset = makeOffsetGroup(jawPivot, `jaw_${tag}_offset`, { rot: [0, sgn * L.spreadRad, 0], pos: [0, 0, 0] });

        // Primary tapered surgical shank
        const shankMesh = markNamedPart(makeMesh(`forceps_shank_${tag}`, shankGeoBase.clone(), matSteel));
        jawOffset.add(shankMesh);

        // Recessed longitudinal fuller on outer face
        const fullerFace = sgn > 0 ? '+x' : '-x';
        const fuller = makeMesh(
            `forceps_fuller_${tag}`,
            makeRecessedPanel(0.014 * S, L.shankH * 0.46, L.shankLen * 0.36, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: fullerFace }),
            matRecess
        );
        fuller.position.set(sgn * (L.shankThick * 0.5 + 0.002 * S), 0, L.shankLen * 0.24);
        jawOffset.add(fuller);

        // Ergonomic medical silicone grip cushion
        const gripSleeve = markNamedPart(makeMesh(
            `forceps_grip_sleeve_${tag}`,
            makeRoundedBox(L.shankThick * 1.48, L.shankH * 1.06, L.shankLen * 0.34, 0.012 * S, 2, roleProfile.smoothness),
            matSilicone
        ));
        gripSleeve.position.set(sgn * 0.004 * S, 0, L.shankLen * 0.54);
        jawOffset.add(gripSleeve);

        // 4 tactile transverse grip serration ribs on outer cushion face
        for (let i = 0; i < 4; i++) {
            const ribZ = L.shankLen * (0.43 + i * 0.072);
            const rib = makeMesh(`forceps_grip_rib_${tag}_${i}`, gripRibGeo, matEnamel);
            rib.position.set(sgn * (L.shankThick * 0.78 + 0.005 * S), 0, ribZ);
            jawOffset.add(rib);
        }

        // Color-coded identification stud on outer shank
        const idBadge = makeMesh(`forceps_id_badge_${tag}`, badgeGeo, matGlow, false);
        idBadge.rotation.z = Math.PI * 0.5;
        idBadge.position.set(sgn * (L.shankThick * 0.5 + 0.004 * S), 0, L.shankLen * 0.80);
        jawOffset.add(idBadge);

        // Stepped precision neck transition collar
        const neckCollar = makeMesh(
            `forceps_neck_collar_${tag}`,
            makeRoundedBox(L.shankThick * 1.24, L.shankH * 0.62, 0.042 * S, 0.009 * S, 2, roleProfile.smoothness),
            matEnamel
        );
        neckCollar.position.set(0, 0, L.shankLen - 0.010 * S);
        jawOffset.add(neckCollar);

        // Asymmetric internal alignment guide pin (left) + receiver collar (right)
        if (sgn > 0) {
            const pinPts = [
                [-L.shankThick * 0.3, 0, L.shankLen * 0.66],
                [-L.heelHalfW * 1.85, 0, L.shankLen * 0.66]
            ];
            const guidePin = markNamedPart(makeMesh(
                'forceps_guide_pin',
                makeTaperedTube(pinPts, [L.rPin, L.rPin * 0.72], 8, 10, { profile: 'round', capEnds: true }),
                matSteel
            ));
            jawOffset.add(guidePin);
        } else {
            const guideCollar = markNamedPart(makeMesh(
                'forceps_guide_collar',
                makeLatheProfile([
                    [0, 0],
                    [L.rPin * 1.65, 0],
                    [L.rPin * 1.65, 0.018 * S],
                    [L.rPin * 1.20, 0.024 * S],
                    [0, 0.024 * S]
                ], 12),
                matEnamel
            ));
            guideCollar.rotation.z = -Math.PI * 0.5;
            guideCollar.position.set(L.shankThick * 0.42, 0, L.shankLen * 0.66);
            jawOffset.add(guideCollar);
        }

        // Precision Tip Geometry (varies by tipStyle structure knob)
        if (tipStyle === 'curved') {
            const curvePts = [
                [0, 0, L.shankLen - 0.015 * S],
                [-sgn * 0.012 * S, 0.010 * S, L.shankLen + L.tipLen * 0.42],
                [-sgn * 0.044 * S, 0.036 * S, L.shankLen + L.tipLen * 0.80],
                [-sgn * 0.068 * S, 0.056 * S, L.shankLen + L.tipLen * 1.02]
            ];
            const tipGeo = bakeConvexEdgeHighlight(
                makeTaperedTube(curvePts, [L.shankH * 0.24, L.shankH * 0.19, L.shankH * 0.13, L.shankH * 0.07], 14, 10, {
                    profile: 'strap',
                    aspect: 0.48,
                    widthHint: [0, 1, 0],
                    capEnds: true
                }),
                0.14
            );
            const tipMesh = markNamedPart(makeMesh(`forceps_tip_${tag}`, tipGeo, matSteel));
            jawOffset.add(tipMesh);

            for (let t = 0; t < 3; t++) {
                const frac = 0.48 + t * 0.18;
                const tooth = makeMesh(`forceps_tip_tooth_${tag}_${t}`, serrationGeo, matSteel);
                tooth.position.set(
                    -sgn * (0.018 + t * 0.016) * S,
                    (0.014 + t * 0.014) * S,
                    L.shankLen + L.tipLen * frac
                );
                tooth.rotation.y = -sgn * 0.35;
                jawOffset.add(tooth);
            }
        } else if (tipStyle === 'serrated_clamp') {
            const clampPts2D = [
                [L.shankLen - 0.015 * S, -L.shankH * 0.24],
                [L.shankLen + L.tipLen * 0.55, -L.shankH * 0.30],
                [L.shankLen + L.tipLen, -L.shankH * 0.38],
                [L.shankLen + L.tipLen * 1.06, 0],
                [L.shankLen + L.tipLen, L.shankH * 0.38],
                [L.shankLen + L.tipLen * 0.55, L.shankH * 0.30],
                [L.shankLen - 0.015 * S, L.shankH * 0.24]
            ];
            const clampGeo = bakeConvexEdgeHighlight(
                makeBeveledExtrude(clampPts2D, L.shankThick * 0.92, 0.004 * S, {
                    axis: 'x',
                    cornerRadius: 0.008 * S,
                    bevelSegments: 2,
                    smoothBevel: true
                }),
                0.15
            );
            const tipMesh = markNamedPart(makeMesh(`forceps_tip_${tag}`, clampGeo, matSteel));
            jawOffset.add(tipMesh);

            const clampPad = makeMesh(
                `forceps_clamp_pad_${tag}`,
                makeRoundedBox(0.012 * S, L.shankH * 0.62, L.tipLen * 0.48, 0.004 * S, 2, 2.4),
                matSilicone
            );
            clampPad.position.set(-sgn * (L.shankThick * 0.48), 0, L.shankLen + L.tipLen * 0.72);
            jawOffset.add(clampPad);

            for (let t = 0; t < 4; t++) {
                const tooth = makeMesh(`forceps_tip_tooth_${tag}_${t}`, serrationGeo, matSteel);
                tooth.position.set(-sgn * (L.shankThick * 0.64), 0, L.shankLen + L.tipLen * (0.50 + t * 0.14));
                jawOffset.add(tooth);
            }
        } else {
            // Straight precision needle-point tips
            const straightPts2D = [
                [L.shankLen - 0.015 * S, -L.shankH * 0.24],
                [L.shankLen + L.tipLen * 0.65, -L.shankH * 0.14],
                [L.shankLen + L.tipLen, -L.shankH * 0.06],
                [L.shankLen + L.tipLen * 1.04, 0],
                [L.shankLen + L.tipLen, L.shankH * 0.06],
                [L.shankLen + L.tipLen * 0.65, L.shankH * 0.14],
                [L.shankLen - 0.015 * S, L.shankH * 0.24]
            ];
            const tipGeo = bakeConvexEdgeHighlight(
                makeBeveledExtrude(straightPts2D, L.shankThick * 0.78, 0.0035 * S, {
                    axis: 'x',
                    cornerRadius: 0.005 * S,
                    bevelSegments: 2,
                    smoothBevel: true
                }),
                0.14
            );
            const tipMesh = markNamedPart(makeMesh(`forceps_tip_${tag}`, tipGeo, matSteel));
            jawOffset.add(tipMesh);

            for (let t = 0; t < 3; t++) {
                const tooth = makeMesh(`forceps_tip_tooth_${tag}_${t}`, serrationGeo, matSteel);
                tooth.position.set(-sgn * (L.shankThick * 0.44), 0, L.shankLen + L.tipLen * (0.44 + t * 0.19));
                jawOffset.add(tooth);
            }
        }
    }

    shankGeoBase.dispose();
    serrationGeo.dispose();
    gripRibGeo.dispose();
    badgeGeo.dispose();

    // ---- 4. Optional Clinical Calibration Stand, Spec Plaque & Specimen Dish ----
    if (hasCalibrationStand) {
        const plinth = markNamedPart(makeMesh(
            'calibration_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.105 * S, 0.028 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.40));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTopY = L.plinthH + 0.016 * S;
        const topBay = makeMesh(
            'calibration_top_bay',
            makeRecessedPanel(L.plinthW * 0.84, 0.036 * S, L.plinthD * 0.84, 0.038 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }),
            matRecess
        );
        topBay.position.set(0, plinthTopY - 0.010 * S, 0);
        animGroup.add(topBay);

        const rearVent = makeMesh(
            'calibration_rear_vent',
            makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.54, 0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S),
            matRecess
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5 + 0.016 * S, -L.plinthD * 0.5 + 0.012 * S);
        animGroup.add(rearVent);

        const ledStrip = makeMesh(
            'calibration_led_bar',
            makeRoundedBox(L.plinthW * 0.68, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.4),
            matGlow,
            false
        );
        ledStrip.position.set(0, plinthTopY + 0.004 * S, -L.plinthD * 0.36);
        animGroup.add(ledStrip);

        // Front Spec Plaque mounted on plinth +Z face
        const plaqueHousing = markNamedPart(makeMesh(
            'calibration_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.011 * S, 2, 2.6),
            matSteel
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_forceps_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.glow;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F0F6FC';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PRECISION FORCEPS', 32, h * 0.38, w - 64);
            ctx2d.fillStyle = pal.glow;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText(`GRADE ${pal.code} · LAB CALIBRATED`, 32, h * 0.72, w - 64);
        }, {
            width: 512,
            height: 160,
            dayEmissive: pal.glow,
            dayEmissiveIntensity: 0.30,
            nightEmissive: pal.glow,
            nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        mountSurfaceDecal('calibration_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        // Twin Cradle Uprights supporting the forceps underside without floating
        const evalForcepsUndersideY = (zLocal) => L.forcepsY - zLocal * Math.sin(L.tiltX) - L.shankH * 0.46;

        const zRearSupport = -L.halfLen * 0.62;
        const yRearTop = evalForcepsUndersideY(zRearSupport) + 0.012 * S;
        const rearPillarH = Math.max(0.08 * S, yRearTop - (plinthTopY - 0.018 * S));
        const rearPillar = markNamedPart(makeMesh(
            'cradle_pillar_rear',
            makeRoundedBox(0.082 * S, rearPillarH, 0.072 * S, 0.014 * S, 2, roleProfile.smoothness),
            matEnamel
        ));
        rearPillar.position.set(0, plinthTopY - 0.018 * S + rearPillarH * 0.5, zRearSupport * Math.cos(L.tiltX));
        animGroup.add(rearPillar);

        const rearSaddle = makeMesh(
            'cradle_saddle_rear',
            makeRoundedBox(0.22 * S, 0.032 * S, 0.078 * S, 0.010 * S, 2, 2.5),
            matSteel
        );
        rearSaddle.position.set(0, yRearTop - 0.006 * S, zRearSupport * Math.cos(L.tiltX));
        rearSaddle.rotation.x = L.tiltX;
        animGroup.add(rearSaddle);

        const zFrontSupport = L.halfLen * 0.06;
        const yFrontTop = evalForcepsUndersideY(zFrontSupport) + 0.010 * S;
        const frontPillarH = Math.max(0.08 * S, yFrontTop - (plinthTopY - 0.018 * S));
        const frontPillar = markNamedPart(makeMesh(
            'cradle_pillar_front',
            makeRoundedBox(0.076 * S, frontPillarH, 0.064 * S, 0.014 * S, 2, roleProfile.smoothness),
            matEnamel
        ));
        frontPillar.position.set(0, plinthTopY - 0.018 * S + frontPillarH * 0.5, zFrontSupport * Math.cos(L.tiltX));
        animGroup.add(frontPillar);

        const frontSaddle = makeMesh(
            'cradle_saddle_front',
            makeRoundedBox(0.32 * S, 0.028 * S, 0.068 * S, 0.010 * S, 2, 2.5),
            matSteel
        );
        frontSaddle.position.set(0, yFrontTop - 0.006 * S, zFrontSupport * Math.cos(L.tiltX));
        frontSaddle.rotation.x = L.tiltX;
        animGroup.add(frontSaddle);

        // Front Optical Specimen Calibration Dish + Hovering Core Crystal (well below raised tips)
        const dishZ = L.plinthD * 0.28;
        const dishBase = markNamedPart(makeMesh(
            'specimen_dish_base',
            makeLatheProfile([
                [0, 0],
                [L.rDish, 0],
                [L.rDish, 0.026 * S],
                [L.rDish * 0.88, 0.032 * S],
                [L.rDish * 0.82, 0.016 * S],
                [0, 0.016 * S]
            ], 24),
            matSteel
        ));
        dishBase.position.set(0, plinthTopY - 0.012 * S, dishZ);
        animGroup.add(dishBase);

        const dishDome = makeMesh(
            'specimen_dish_dome',
            new THREE.SphereGeometry(L.rDish * 0.78, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.48),
            matGlass,
            false
        );
        dishDome.position.set(0, plinthTopY + 0.004 * S, dishZ);
        animGroup.add(dishDome);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, plinthTopY + 0.052 * S, dishZ], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
        }));
        const coreCrystal = makeMesh(
            'specimen_core_crystal',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 0)), 0.16),
            matGlow,
            false
        );
        corePivot.add(coreCrystal);
    }

    // ---- 5. Standard Sockets & Physics Colliders ----
    const topAnchorY = hasCalibrationStand ? (L.forcepsY + 0.24 * S) : (L.forcepsY + 0.16 * S);
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', forcepsPose, [0, 0, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(animGroup, { name: 'col_forceps_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}