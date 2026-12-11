// Asset: condenser_microphone_shockmount | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Blueprint: Weighted isolation plinth + telescoping clutch shaft + hinged spider shockmount + large-diaphragm condenser mic + optional gooseneck pop filter.
// Rig: hinge_mechanism (lever_pivot X-tilt + optional pop_filter_pivot Y-swing), bottom-center / bottom-only.

export const meta = {
    id: 'condenser_microphone_shockmount',
    name: 'Condenser Microphone Shockmount',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['studio_microphone', 'tilt_mount', 'audio_capture'],
    sceneTags: ['microphone', 'shockmount', 'condenser', 'creator_studio', 'podcast', 'audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'studio_silver', 'crimson_broadcast'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasPopFilter: { type: 'boolean', group: 'structure', default: true },
        tiltAmount: { type: 'number', group: 'state', default: 0.15, min: -0.5, max: 0.5, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Gold Studio', values: { colorway: 'obsidian_gold', accentColor: '', standHeight: 0.24, hasPopFilter: true, tiltAmount: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desk Silver', values: { colorway: 'studio_silver', accentColor: '', standHeight: 0.18, hasPopFilter: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Broadcast Tall Rig', values: { colorway: 'crimson_broadcast', accentColor: '', standHeight: 0.32, hasPopFilter: true, tiltAmount: 0.25, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'On-Air Night Session', values: { colorway: 'obsidian_gold', accentColor: '#FF3B6B', standHeight: 0.26, hasPopFilter: true, tiltAmount: -0.15, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Silver Vocal', values: { colorway: 'studio_silver', accentColor: '#00E5FF', standHeight: 0.22, hasPopFilter: false, tiltAmount: 0.30, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_boom_arm_clamp', 'audio_interface_mixer', 'acoustic_foam_baffle_panel', 'studio_monitor_speaker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'studio_silver', 'crimson_broadcast'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.18, 0.32, 0.24);
    const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
    const tiltAmount = clamp(options.tiltAmount, -0.5, 0.5, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, hasPopFilter, tiltAmount, nightMode, scale: S });

    const PALETTES = {
        obsidian_gold: { body: '#2B303A', trim: '#D4A24C', mesh: '#4A515E', rubber: '#1F232A', band: '#C93B4B', glow: '#FF3B6B' },
        studio_silver: { body: '#B8C4D0', trim: '#DCE4EC', mesh: '#586270', rubber: '#262B33', band: '#2F6FD6', glow: '#00E5FF' },
        crimson_broadcast: { body: '#9E2A3B', trim: '#D4A24C', mesh: '#3A414A', rubber: '#1E2228', band: '#2B303A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rBase: 0.132 * S,
        basePadH: 0.012 * S,
        baseH: 0.052 * S,
        standH: standHeight * S,
        yokePivotY: (0.052 + standHeight) * S,
        cageFwdZ: 0.062 * S,
        cageCenterOffY: 0.058 * S,
        cageH: 0.114 * S,
        rOuterRing: 0.086 * S,
        rInnerRing: 0.044 * S,
        rMic: 0.039 * S,
        micBodyH: 0.152 * S,
        micGrilleH: 0.094 * S,
        rPop: 0.072 * S,
        popZ: 0.122 * S,
        tiltRad: tiltAmount * 0.52,
        micTopLocalY: (0.058 + 0.076 + 0.094 + 0.016) * S
    });

    const matBody = makeMat('mat_mic_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matTrim = makeMat('mat_mic_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matMesh = makeMat('mat_mic_mesh', 'secondary_trim', {
        color: pal.mesh, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matBand = makeMat('mat_mic_band', 'cloth_accent', {
        color: pal.band, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_mic_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP-87 PRO', w * 0.5, h * 0.30, w - 56);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.56, 36, Math.PI * 0.15, Math.PI * 0.85, true);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.74, w * 0.5 + 32, h * 0.62);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('48V  -10dB  80Hz', w * 0.5, h * 0.86, w - 56);
    }, {
        width: 512, height: 320, roughness: 0.24, metalness: 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
        if (matByName.mat_mic_trim) matByName.mat_mic_trim.color.set(p.trim);
        if (matByName.mat_mic_mesh) matByName.mat_mic_mesh.color.set(p.mesh);
        if (matByName.mat_mic_band) matByName.mat_mic_band.color.set(p.band);
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_glow, g, 0.30);
            setNightEmissive(matByName.mat_mic_glow, g, 1.55);
        }
        if (matByName.mat_mic_badge) {
            setDayEmissive(matByName.mat_mic_badge, g, 0.15);
            setNightEmissive(matByName.mat_mic_badge, g, 0.85);
        }
    });

    // --- 1. Weighted Isolation Base & Rear XLR Bulkhead ---
    const basePadGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 0.98, L.basePadH], [0, L.basePadH]
    ], 24);
    const basePad = markNamedPart(makeMesh('mic_base_pad', basePadGeo, matRubber));
    animGroup.add(basePad);

    const basePlinthGeo = makeLatheProfile([
        [0, L.basePadH - 0.002 * S],
        [L.rBase * 0.94, L.basePadH - 0.002 * S],
        [L.rBase * 0.92, L.basePadH + 0.016 * S],
        [L.rBase * 0.78, L.basePadH + 0.028 * S],
        [L.rBase * 0.56, L.baseH],
        [0, L.baseH]
    ], 24);
    const basePlinth = markNamedPart(makeMesh('mic_base_plinth', basePlinthGeo, matBody));
    animGroup.add(basePlinth);

    const baseTrimRing = makeMesh('mic_base_trim_ring', new THREE.TorusGeometry(L.rBase * 0.82, 0.0045 * S, 8, 28), matTrim);
    baseTrimRing.rotation.x = Math.PI * 0.5;
    baseTrimRing.position.set(0, L.basePadH + 0.025 * S, 0);
    animGroup.add(baseTrimRing);

    const boltGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.006 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bolt = makeMesh(`mic_base_bolt_${i}`, boltGeo, matTrim);
        bolt.position.set(Math.cos(ang) * L.rBase * 0.67, L.baseH - 0.006 * S, Math.sin(ang) * L.rBase * 0.67);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const rearPortHousing = markNamedPart(makeMesh(
        'mic_base_rear_port',
        makeRecessedPanel(0.056 * S, 0.028 * S, 0.036 * S, 0.007 * S, 0.014 * S, 0.004 * S),
        matRubber
    ));
    rearPortHousing.rotation.y = Math.PI;
    rearPortHousing.position.set(0, L.basePadH + 0.016 * S, -L.rBase * 0.82);
    const rearCableCollar = makeMesh('mic_base_xlr_collar', new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.022 * S, 10), matTrim);
    rearCableCollar.rotation.x = Math.PI * 0.5;
    rearCableCollar.position.set(0, L.basePadH + 0.016 * S, -L.rBase * 0.94);
    animGroup.add(rearPortHousing, rearCableCollar);

    // --- 2. Telescoping Stand Shaft & Knurled Height Clutch ---
    const shaftBotCollarGeo = makeLatheProfile([
        [0, L.baseH - 0.005 * S], [0.034 * S, L.baseH - 0.005 * S],
        [0.032 * S, L.baseH + 0.014 * S], [0.024 * S, L.baseH + 0.024 * S], [0, L.baseH + 0.024 * S]
    ], 16);
    const shaftBotCollar = makeMesh('mic_stand_base_collar', shaftBotCollarGeo, matTrim);
    animGroup.add(shaftBotCollar);

    const lowerShaftH = L.standH * 0.54;
    const lowerShaftGeo = makeLatheProfile([
        [0, L.baseH + 0.014 * S], [0.020 * S, L.baseH + 0.014 * S],
        [0.019 * S, L.baseH + lowerShaftH], [0, L.baseH + lowerShaftH]
    ], 16);
    const lowerShaft = markNamedPart(makeMesh('mic_stand_lower_tube', lowerShaftGeo, matBody));
    animGroup.add(lowerShaft);

    const clutchY = L.baseH + lowerShaftH;
    const clutchGeo = makeLatheProfile([
        [0, clutchY - 0.014 * S], [0.025 * S, clutchY - 0.014 * S],
        [0.028 * S, clutchY - 0.008 * S], [0.028 * S, clutchY + 0.018 * S],
        [0.022 * S, clutchY + 0.024 * S], [0, clutchY + 0.024 * S]
    ], 16);
    const clutchBody = markNamedPart(makeMesh('mic_stand_clutch_ring', clutchGeo, matRubber));
    animGroup.add(clutchBody);

    const ribGeo = makeRoundedBox(0.006 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rib = makeMesh(`mic_clutch_rib_${i}`, ribGeo, matTrim);
        rib.position.set(Math.cos(ang) * 0.027 * S, clutchY + 0.005 * S, Math.sin(ang) * 0.027 * S);
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const upperShaftGeo = makeLatheProfile([
        [0, clutchY + 0.010 * S], [0.014 * S, clutchY + 0.010 * S],
        [0.014 * S, L.yokePivotY - 0.012 * S], [0, L.yokePivotY - 0.012 * S]
    ], 16);
    const upperShaft = markNamedPart(makeMesh('mic_stand_upper_tube', upperShaftGeo, matTrim));
    animGroup.add(upperShaft);

    const yokeStemBracket = makeMesh(
        'mic_yoke_stem_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.076 * S, 0.008 * S, 2, roleProfile.smoothness)),
        matBody
    );
    yokeStemBracket.position.set(0, L.yokePivotY - 0.008 * S, -L.cageFwdZ * 0.45);
    const yokeMountBlock = makeMesh(
        'mic_yoke_knuckle_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.038 * S, 0.038 * S, 0.009 * S, 2, roleProfile.smoothness)),
        matBody
    );
    yokeMountBlock.position.set(0, L.yokePivotY, -L.cageFwdZ);
    animGroup.add(yokeStemBracket, yokeMountBlock);

    // --- 3. Articulated Tilt Hinge (lever_pivot -> cradle_tilt_offset) ---
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.yokePivotY, -L.cageFwdZ], {
        role: 'tilt_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 45] }
    }));
    const cradleOff = makeOffsetGroup(leverPivot, 'cradle_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    // Side-mounted asymmetric tension clutch handle on -X
    const clutchAxle = makeMesh('mic_tilt_axle', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.068 * S, 12), matTrim);
    clutchAxle.rotation.z = Math.PI * 0.5;
    const clutchKnob = markNamedPart(makeMesh(
        'mic_tilt_clutch_knob',
        bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.030 * S, 0.030 * S, 0.007 * S, 2, 2.5)),
        matRubber
    ));
    clutchKnob.position.set(-0.034 * S, 0, 0);
    const clutchWing = makeMesh(
        'mic_tilt_clutch_lever',
        bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.048 * S, 0.005 * S, 2, 2.5)),
        matTrim
    );
    clutchWing.position.set(-0.042 * S, 0, -0.014 * S);
    const clutchCapR = makeMesh('mic_tilt_cap_l', new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.010 * S, 10), matTrim);
    clutchCapR.rotation.z = Math.PI * 0.5;
    clutchCapR.position.set(0.028 * S, 0, 0);
    cradleOff.add(clutchAxle, clutchKnob, clutchWing, clutchCapR);

    // Bridge arm from tilt knuckle to outer shockmount rear hub
    const yokeArm = markNamedPart(makeMesh(
        'shock_yoke_bridge_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.056 * S, 0.007 * S, 2, 2.5)),
        matBody
    ));
    yokeArm.position.set(0, L.cageCenterOffY * 0.16, 0.022 * S);
    cradleOff.add(yokeArm);

    const cageY = L.cageCenterOffY;
    const cageZ = L.cageFwdZ;
    const ringBotY = cageY - L.cageH * 0.5;
    const ringTopY = cageY + L.cageH * 0.5;

    // Rear spider mount gusset bridging yokeArm to both outer rings
    makeStrutBetween('shock_rear_gusset_bot', [0, L.cageCenterOffY * 0.14, 0.022 * S], [0, ringBotY, cageZ - L.rOuterRing], 0.010 * S, matTrim, { parent: cradleOff, embed: 0.010 * S });
    makeStrutBetween('shock_rear_gusset_top', [0, L.cageCenterOffY * 0.18, 0.022 * S], [0, ringTopY, cageZ - L.rOuterRing], 0.010 * S, matTrim, { parent: cradleOff, embed: 0.010 * S });

    // --- 4. Spider Shockmount Cage (Outer Rings, Bowed Struts, Inner Cradle & Elastic Bands) ---
    const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.0085 * S, 10, 28);
    const shockRingBot = markNamedPart(makeMesh('shock_ring_bot', outerRingGeo, matBody));
    shockRingBot.rotation.x = Math.PI * 0.5;
    shockRingBot.position.set(0, ringBotY, cageZ);
    const shockRingTop = markNamedPart(makeMesh('shock_ring_top', outerRingGeo, matBody));
    shockRingTop.rotation.x = Math.PI * 0.5;
    shockRingTop.position.set(0, ringTopY, cageZ);
    cradleOff.add(shockRingBot, shockRingTop);
    outerRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const outerAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const outerTopAnchors = [];
    const outerBotAnchors = [];

    for (let i = 0; i < 4; i++) {
        const ang = outerAngles[i];
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const pBot = [cx * L.rOuterRing, ringBotY, cageZ + cz * L.rOuterRing];
        const pMid = [cx * (L.rOuterRing + 0.010 * S), cageY, cageZ + cz * (L.rOuterRing + 0.010 * S)];
        const pTop = [cx * L.rOuterRing, ringTopY, cageZ + cz * L.rOuterRing];
        outerBotAnchors.push(pBot);
        outerTopAnchors.push(pTop);

        const strutGeo = makeTaperedTube([pBot, pMid, pTop], [0.007 * S, 0.0085 * S, 0.007 * S], 10, 8);
        const strutMesh = makeMesh(`shock_outer_strut_${i}`, strutGeo, matBody);
        cradleOff.add(strutMesh);

        const lugTop = makeMesh(`shock_lug_top_${i}`, lugGeo, matTrim);
        lugTop.position.set(cx * (L.rOuterRing - 0.006 * S), ringTopY, cageZ + cz * (L.rOuterRing - 0.006 * S));
        lugTop.rotation.y = -ang;
        const lugBot = makeMesh(`shock_lug_bot_${i}`, lugGeo, matTrim);
        lugBot.position.set(cx * (L.rOuterRing - 0.006 * S), ringBotY, cageZ + cz * (L.rOuterRing - 0.006 * S));
        lugBot.rotation.y = -ang;
        cradleOff.add(lugTop, lugBot);
    }
    lugGeo.dispose();

    // Inner Microphone Cradle Sleeve + Twin Release Pinch Levers
    const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.007 * S, 10, 24);
    const innerRingBot = markNamedPart(makeMesh('shock_inner_ring_bot', innerRingGeo, matTrim));
    innerRingBot.rotation.x = Math.PI * 0.5;
    innerRingBot.position.set(0, ringBotY + 0.012 * S, cageZ);
    const innerRingTop = markNamedPart(makeMesh('shock_inner_ring_top', innerRingGeo, matTrim));
    innerRingTop.rotation.x = Math.PI * 0.5;
    innerRingTop.position.set(0, ringTopY - 0.012 * S, cageZ);
    cradleOff.add(innerRingBot, innerRingTop);
    innerRingGeo.dispose();

    const cradleSleeveGeo = makeLatheProfile([
        [0, ringBotY + 0.010 * S],
        [L.rInnerRing + 0.004 * S, ringBotY + 0.010 * S],
        [L.rInnerRing + 0.004 * S, ringTopY - 0.010 * S],
        [0, ringTopY - 0.010 * S]
    ], 20);
    const cradleSleeve = markNamedPart(makeMesh('shock_inner_sleeve', cradleSleeveGeo, matRubber));
    cradleSleeve.position.set(0, 0, cageZ);
    cradleOff.add(cradleSleeve);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pinch = makeMesh(
            `shock_pinch_lever_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.028 * S, 0.004 * S, 2, 2.5)),
            matTrim
        );
        pinch.position.set(sgn * (L.rInnerRing + 0.012 * S), ringBotY + 0.018 * S, cageZ - 0.012 * S);
        pinch.rotation.y = sgn * 0.25;
        cradleOff.add(pinch);
    }

    // 8 Criss-Crossed Elastic Suspension Bands (Outer Lugs <-> Inner Cradle Hooks)
    const innerHookTopY = ringTopY - 0.014 * S;
    const innerHookBotY = ringBotY + 0.014 * S;
    for (let i = 0; i < 4; i++) {
        const angA = outerAngles[i];
        const angMid = angA + Math.PI * 0.25;
        const innerTopPt = [Math.cos(angMid) * (L.rInnerRing + 0.002 * S), innerHookTopY, cageZ + Math.sin(angMid) * (L.rInnerRing + 0.002 * S)];
        const innerBotPt = [Math.cos(angMid) * (L.rInnerRing + 0.002 * S), innerHookBotY, cageZ + Math.sin(angMid) * (L.rInnerRing + 0.002 * S)];
        const nextIdx = (i + 1) % 4;

        makeStrutBetween(`shock_cord_top_a_${i}`, outerTopAnchors[i], innerTopPt, 0.0036 * S, matBand, { parent: cradleOff, embed: 0.006 * S, radialSeg: 6 });
        makeStrutBetween(`shock_cord_top_b_${i}`, outerTopAnchors[nextIdx], innerTopPt, 0.0036 * S, matBand, { parent: cradleOff, embed: 0.006 * S, radialSeg: 6 });
        makeStrutBetween(`shock_cord_bot_a_${i}`, outerBotAnchors[i], innerBotPt, 0.0036 * S, matBand, { parent: cradleOff, embed: 0.006 * S, radialSeg: 6 });
        makeStrutBetween(`shock_cord_bot_b_${i}`, outerBotAnchors[nextIdx], innerBotPt, 0.0036 * S, matBand, { parent: cradleOff, embed: 0.006 * S, radialSeg: 6 });
    }

    // --- 5. Large-Diaphragm Studio Condenser Microphone ---
    const micBotY = cageY - L.micBodyH * 0.56;
    const micTopBodyY = micBotY + L.micBodyH;

    const xlrTailGeo = makeLatheProfile([
        [0, micBotY - 0.032 * S],
        [0.017 * S, micBotY - 0.032 * S],
        [0.020 * S, micBotY - 0.016 * S],
        [0.031 * S, micBotY + 0.004 * S],
        [0, micBotY + 0.004 * S]
    ], 16);
    const xlrTail = markNamedPart(makeMesh('mic_xlr_tail', xlrTailGeo, matTrim));
    xlrTail.position.set(0, 0, cageZ);
    cradleOff.add(xlrTail);

    const micChassisGeo = makeLatheProfile([
        [0, micBotY],
        [L.rMic * 0.88, micBotY],
        [L.rMic * 0.94, micBotY + 0.012 * S],
        [L.rMic, micTopBodyY - 0.010 * S],
        [L.rMic * 0.96, micTopBodyY],
        [0, micTopBodyY]
    ], 24);
    const micChassis = markNamedPart(makeMesh('mic_chassis_body', micChassisGeo, matBody));
    micChassis.position.set(0, 0, cageZ);
    cradleOff.add(micChassis);

    // Front Studio Badge Plate + 512px Decal + Physical Toggle Switches
    const badgePlateY = micTopBodyY - 0.036 * S;
    const micControlPlate = markNamedPart(makeMesh(
        'mic_front_badge_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.6)),
        matTrim
    ));
    micControlPlate.position.set(0, badgePlateY, cageZ + L.rMic - 0.002 * S);
    cradleOff.add(micControlPlate);

    mountSurfaceDecal('mic_front_badge_decal', micControlPlate, matBadge, [0.038 * S, 0.025 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: cradleOff
    });

    for (const sgn of [-1, 1]) {
        const sw = makeMesh(`mic_switch_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.008 * S, 0.005 * S, 0.008 * S, 0.0015 * S, 1, 2.5), matRubber);
        sw.position.set(sgn * 0.012 * S, badgePlateY - 0.024 * S, cageZ + L.rMic + 0.001 * S);
        cradleOff.add(sw);
    }

    // Rear Acoustic Serial Plate for Back-3/4 Polish
    const rearPlate = makeMesh(
        'mic_rear_serial_plate',
        makeRecessedPanel(0.036 * S, 0.046 * S, 0.012 * S, 0.005 * S, 0.005 * S, 0.003 * S),
        matTrim
    );
    rearPlate.rotation.y = Math.PI;
    rearPlate.position.set(0, badgePlateY - 0.004 * S, cageZ - L.rMic + 0.002 * S);
    cradleOff.add(rearPlate);

    // Localized ON-AIR Illuminated Ring beneath Capsule Grille
    const statusRing = markNamedPart(makeMesh('mic_onair_status_ring', new THREE.TorusGeometry(L.rMic * 0.99, 0.0042 * S, 8, 28), matGlow, false));
    statusRing.rotation.x = Math.PI * 0.5;
    statusRing.position.set(0, micTopBodyY + 0.003 * S, cageZ);
    cradleOff.add(statusRing);

    // Large-Diaphragm Capsule Headbasket + Structural Brass Ribs
    const grilleBaseY = micTopBodyY + 0.006 * S;
    const grilleCollarGeo = makeLatheProfile([
        [0, grilleBaseY - 0.003 * S], [L.rMic * 1.04, grilleBaseY - 0.003 * S],
        [L.rMic * 1.04, grilleBaseY + 0.010 * S], [L.rMic * 0.96, grilleBaseY + 0.014 * S], [0, grilleBaseY + 0.014 * S]
    ], 24);
    const grilleCollar = makeMesh('mic_grille_collar', grilleCollarGeo, matTrim);
    grilleCollar.position.set(0, 0, cageZ);
    cradleOff.add(grilleCollar);

    const gY0 = grilleBaseY + 0.010 * S;
    const gTopY = gY0 + L.micGrilleH;
    const grilleBasketGeo = makeLatheProfile([
        [0, gY0],
        [L.rMic * 0.96, gY0],
        [L.rMic * 1.02, gY0 + L.micGrilleH * 0.35],
        [L.rMic * 1.00, gY0 + L.micGrilleH * 0.68],
        [L.rMic * 0.84, gY0 + L.micGrilleH * 0.88],
        [L.rMic * 0.52, gY0 + L.micGrilleH * 0.97],
        [0, gTopY]
    ], 24);
    const grilleBasket = markNamedPart(makeMesh('mic_capsule_grille', grilleBasketGeo, matMesh));
    grilleBasket.position.set(0, 0, cageZ);
    cradleOff.add(grilleBasket);

    // Structural side ribs + horizontal equator band + crown button on the headbasket
    for (const sgn of [-1, 1]) {
        const ribCurve = [
            [sgn * L.rMic * 1.01, gY0 + 0.002 * S, cageZ],
            [sgn * L.rMic * 1.05, gY0 + L.micGrilleH * 0.50, cageZ],
            [sgn * L.rMic * 0.86, gY0 + L.micGrilleH * 0.88, cageZ],
            [0, gTopY + 0.002 * S, cageZ]
        ];
        const sideRib = makeMesh(`mic_grille_rib_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(ribCurve, 0.0042 * S, 12, 6), matTrim);
        cradleOff.add(sideRib);
    }
    const grilleEquator = makeMesh('mic_grille_equator_band', new THREE.TorusGeometry(L.rMic * 1.02, 0.0038 * S, 8, 28), matTrim);
    grilleEquator.rotation.x = Math.PI * 0.5;
    grilleEquator.position.set(0, gY0 + L.micGrilleH * 0.48, cageZ);
    const grilleCrown = makeMesh('mic_grille_crown_cap', new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.006 * S, 12), matTrim);
    grilleCrown.position.set(0, gTopY + 0.002 * S, cageZ);
    cradleOff.add(grilleEquator, grilleCrown);

    // --- 6. Optional Articulated Gooseneck Pop Filter (Structure Knob) ---
    if (hasPopFilter) {
        const clampY = L.baseH + lowerShaftH * 0.58;
        const popPivot = markNamedPart(mountPivotAtLocal('pop_filter_pivot', animGroup, [0, clampY, 0], {
            role: 'pop_filter_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-55, 55] }
        }));

        const popClamp = markNamedPart(makeMesh(
            'pop_filter_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.008 * S, 2, 2.5)),
            matRubber
        ));
        const popThumbScrew = makeMesh('pop_clamp_thumbscrew', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.024 * S, 10), matTrim);
        popThumbScrew.rotation.z = Math.PI * 0.5;
        popThumbScrew.position.set(-0.028 * S, 0, 0);
        popPivot.add(popClamp, popThumbScrew);

        const popCenterY = (L.yokePivotY + gY0 + L.micGrilleH * 0.45) - clampY;
        const goosePoints = [
            [0.018 * S, 0, 0.006 * S],
            [0.098 * S, popCenterY * 0.12, 0.042 * S],
            [0.124 * S, popCenterY * 0.56, L.popZ * 0.88],
            [0.072 * S, popCenterY * 0.94, L.popZ],
            [L.rPop * 0.95, popCenterY, L.popZ]
        ];
        const gooseneck = markNamedPart(makeMesh('pop_filter_gooseneck', makeTaperedTube(goosePoints, 0.0068 * S, 18, 8), matRubber));
        const popFerrule = makeMesh('pop_filter_ferrule', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.018 * S, 10), matTrim);
        popFerrule.rotation.z = Math.PI * 0.5;
        popFerrule.position.set(L.rPop * 0.96, popCenterY, L.popZ);

        const popFrameOuter = markNamedPart(makeMesh('pop_filter_hoop', new THREE.TorusGeometry(L.rPop, 0.0065 * S, 10, 28), matBody));
        popFrameOuter.position.set(0, popCenterY, L.popZ);
        const popFrameInner = makeMesh('pop_filter_trim_ring', new THREE.TorusGeometry(L.rPop * 0.94, 0.0032 * S, 8, 28), matTrim);
        popFrameInner.position.set(0, popCenterY, L.popZ + 0.002 * S);

        const popScreenGeo = new THREE.CylinderGeometry(L.rPop * 0.93, L.rPop * 0.93, 0.004 * S, 24);
        const popScreen = markNamedPart(makeMesh('pop_filter_screen', popScreenGeo, matMesh));
        popScreen.rotation.x = Math.PI * 0.5;
        popScreen.position.set(0, popCenterY, L.popZ);
        popPivot.add(gooseneck, popFerrule, popFrameOuter, popFrameInner, popScreen);
        popScreenGeo.dispose();
    }

    addSocket('top_stack', cradleOff, [0, gTopY + 0.012 * S, cageZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.basePadH + 0.016 * S, -L.rBase * 0.98], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_mic_shockmount_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}