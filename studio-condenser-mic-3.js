// Asset: studio_condenser_mic | Pack: creator_studio | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'studio_condenser_mic',
    name: 'Studio Condenser Mic',
    pack: 'creator_studio',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor_or_table', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['audio_input', 'volume_dial', 'status_indicator'],
    sceneTags: ['microphone', 'studio', 'retro_tech', 'audio', 'music_stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_brass', options: ['vintage_brass', 'studio_matte_black', 'cyber_neon_pink'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        standHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.52, step: 0.04 },
        micTiltDeg: { type: 'number', group: 'proportion', default: -12, min: -35, max: 35, step: 5 },
        hasPopFilter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Brass Condenser', values: { colorway: 'vintage_brass', accentColor: '', standHeight: 0.38, micTiltDeg: -12, hasPopFilter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desk Setup', values: { colorway: 'studio_matte_black', accentColor: '', standHeight: 0.28, micTiltDeg: 0, hasPopFilter: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Broadcast Studio', values: { colorway: 'vintage_brass', accentColor: '', standHeight: 0.52, micTiltDeg: -20, hasPopFilter: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Live Stream Recording', values: { colorway: 'cyber_neon_pink', accentColor: '#FF3B6B', standHeight: 0.38, micTiltDeg: -15, hasPopFilter: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Clean Podcaster', values: { colorway: 'studio_matte_black', accentColor: '#00E5FF', standHeight: 0.44, micTiltDeg: 10, hasPopFilter: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'golden_ui_trophy', 'golden_web3d_showcase', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_brass', 'studio_matte_black', 'cyber_neon_pink'], 'vintage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const standHeight = clamp(options.standHeight, 0.28, 0.52, 0.38);
    const micTiltDeg = clamp(options.micTiltDeg, -35, 35, -12);
    const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, standHeight, micTiltDeg, hasPopFilter, nightMode, scale: S });

    const PALETTES = {
        vintage_brass: { base: '#252930', finish: '#D4A24C', mesh: '#1E222A', capsule: '#D4A24C', glow: '#FF9E2C' },
        studio_matte_black: { base: '#1A1C20', finish: '#3B4048', mesh: '#121417', capsule: '#B8C4D0', glow: '#00E5FF' },
        cyber_neon_pink: { base: '#1E1025', finish: '#FF3B6B', mesh: '#100615', capsule: '#00E5FF', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseR: 0.10 * S,
        baseH: 0.024 * S,
        poleR: 0.012 * S,
        extPoleR: 0.008 * S,
        totalH: standHeight * S,
        shockRingOuterR: 0.052 * S,
        shockRingInnerR: 0.044 * S,
        shockRingW: 0.02 * S,
        micCapsuleR: 0.026 * S,
        micCapsuleH: 0.11 * S
    });

    // PBR Roughness ladder spread: Matte (0.80) -> Satin (0.42) -> Semi-Glossy (0.24) -> Glossy Glass/Bulbs (0.08)
    const matBase = makeMat('mat_mic_base', 'primary_surface', { color: pal.base, roughness: 0.46, metalness: 0.50 });
    const matFinish = makeMat('mat_mic_finish', 'secondary_trim', { color: pal.finish, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matMesh = makeMat('mat_mic_mesh', 'metal_hardware', { color: pal.mesh, roughness: 0.62, metalness: 0.54, microKind: 'panel_lines' });
    const matCapsule = makeMat('mat_mic_capsule', 'metal_hardware', { color: pal.capsule, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mic_base) matByName.mat_mic_base.color.set(p.base);
        if (matByName.mat_mic_finish) matByName.mat_mic_finish.color.set(p.finish);
        if (matByName.mat_mic_mesh) matByName.mat_mic_mesh.color.set(p.mesh);
        if (matByName.mat_mic_capsule) matByName.mat_mic_capsule.color.set(p.capsule);
        if (matByName.mat_mic_glow) {
            matByName.mat_mic_glow.color.set(g);
            setDayEmissive(matByName.mat_mic_glow, g, 0.20);
            setNightEmissive(matByName.mat_mic_glow, g, 1.60);
        }
    });

    // 1. Cast Iron Base with chamfered G2 profile
    const baseGeo = makeLatheProfile([
        [0, 0],
        [L.baseR, 0],
        [L.baseR * 0.94, L.baseH * 0.4],
        [L.baseR * 0.32, L.baseH * 0.9],
        [L.baseR * 0.26, L.baseH],
        [0, L.baseH]
    ], 14);
    const standBase = markNamedPart(makeMesh('mic_desk_base', baseGeo, matBase));
    animGroup.add(standBase);
    baseGeo.dispose();

    // 2. Telescopic Vertical Riser Pole
    const lowerPoleH = L.totalH * 0.65;
    const lowerPoleGeo = makeLatheProfile([[L.poleR, 0], [L.poleR, lowerPoleH], [0, lowerPoleH]], 10);
    const lowerPole = makeMesh('mic_lower_pole', lowerPoleGeo, matBase);
    lowerPole.position.y = L.baseH - 0.002 * S;
    animGroup.add(lowerPole);
    lowerPoleGeo.dispose();

    // Height Adjuster Adjustment Ring/Collar (chunky vinyl mechanical design)
    const collarH = 0.02 * S;
    const collarGeo = makeLatheProfile([[L.poleR * 1.35, 0], [L.poleR * 1.5, collarH * 0.3], [L.poleR * 1.5, collarH * 0.8], [L.poleR * 1.1, collarH], [0, collarH]], 10);
    const collar = makeMesh('mic_adjustment_collar', collarGeo, matFinish);
    collar.position.y = L.baseH + lowerPoleH - 0.005 * S;
    animGroup.add(collar);
    collarGeo.dispose();

    // Extendable inner pole
    const upperPoleH = L.totalH - lowerPoleH;
    const upperPoleGeo = makeLatheProfile([[L.extPoleR, 0], [L.extPoleR, upperPoleH + 0.04 * S], [0, upperPoleH + 0.04 * S]], 10);
    const upperPole = makeMesh('mic_upper_ext_pole', upperPoleGeo, matFinish);
    upperPole.position.y = collar.position.y + collarH;
    animGroup.add(upperPole);
    upperPoleGeo.dispose();

    // 3. Shockmount suspension bracket & hinges at the top of riser pole
    const hingeY = upperPole.position.y + upperPoleH;
    
    // Joint: Mount Pivot to model tilt
    const micPivot = markNamedPart(mountPivotAtLocal('mic_suspension_pivot', animGroup, [0, hingeY, 0], {
        role: 'mic_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: (micTiltDeg - (-35)) / 70
    }));

    const tiltRad = (micTiltDeg * Math.PI) / 180;
    const micOffset = makeOffsetGroup(micPivot, 'mic_tilt_offset', { rot: [tiltRad, 0, 0] });

    // Pivot connector arm (attaches shock mount ring back to the metal stand hinge)
    makeStrutBetween('mic_pivot_yoke', [0, 0, 0], [0, 0, -L.shockRingOuterR * 0.85], 0.007 * S, matBase, { parent: micOffset });

    // 4. Shockmount Suspension Rings (Double rings with detailed rubber bands)
    const shockRingGeo = makeLatheProfile([
        [L.shockRingInnerR, -L.shockRingW * 0.5],
        [L.shockRingOuterR, -L.shockRingW * 0.5],
        [L.shockRingOuterR, L.shockRingW * 0.5],
        [L.shockRingInnerR, L.shockRingW * 0.5],
        [L.shockRingInnerR, -L.shockRingW * 0.5]
    ], 12);

    const outerRing = makeMesh('mic_shockmount_outer_ring', shockRingGeo, matBase);
    outerRing.position.set(0, 0, -L.shockRingOuterR * 0.85);
    outerRing.rotation.x = Math.PI / 2; // Orient horizontally
    micOffset.add(outerRing);

    // Inner shockmount suspension shell (where the microphone body rests)
    const innerRingR = L.shockRingInnerR * 0.72;
    const innerRingGeo = makeLatheProfile([
        [innerRingR * 0.92, -L.shockRingW * 0.45],
        [innerRingR, -L.shockRingW * 0.45],
        [innerRingR, L.shockRingW * 0.45],
        [innerRingR * 0.92, L.shockRingW * 0.45],
        [innerRingR * 0.92, -L.shockRingW * 0.45]
    ], 12);
    const innerRing = makeMesh('mic_shockmount_inner_basket', innerRingGeo, matFinish);
    innerRing.position.set(0, 0, -L.shockRingOuterR * 0.85);
    innerRing.rotation.x = Math.PI / 2;
    micOffset.add(innerRing);
    shockRingGeo.dispose();
    innerRingGeo.dispose();

    // Elastic suspension lines (criss-cross cords bridging the rings)
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const cos = Math.cos(ang);
        const sin = Math.sin(ang);
        const nextCos = Math.cos(ang + Math.PI / 2);
        const nextSin = Math.sin(ang + Math.PI / 2);

        // Outer ring connectors (anchor points) to inner basket
        const outerZ = -L.shockRingOuterR * 0.85;
        makeStrutBetween(`mic_elastic_cord_a_${i}`, 
            [cos * L.shockRingOuterR, -0.005 * S, outerZ + sin * L.shockRingOuterR],
            [nextCos * innerRingR, 0.005 * S, outerZ + nextSin * innerRingR],
            0.002 * S, matMesh, { parent: micOffset }
        );
        makeStrutBetween(`mic_elastic_cord_b_${i}`, 
            [cos * L.shockRingOuterR, 0.005 * S, outerZ + sin * L.shockRingOuterR],
            [nextCos * innerRingR, -0.005 * S, outerZ + nextSin * innerRingR],
            0.002 * S, matMesh, { parent: micOffset }
        );
    }

    // 5. Stylized Microphone Capsule Body
    const micCenterY = 0;
    const micCenterZ = -L.shockRingOuterR * 0.85;
    
    // Lower Solid Chamber
    const bodyH = L.micCapsuleH * 0.55;
    const lowerBodyGeo = makeLatheProfile([
        [L.micCapsuleR * 0.75, -bodyH * 0.5],
        [L.micCapsuleR, -bodyH * 0.4],
        [L.micCapsuleR, bodyH * 0.48],
        [L.micCapsuleR * 0.96, bodyH * 0.5],
        [0, bodyH * 0.5]
    ], 12);
    const lowerBody = makeMesh('mic_lower_body_casing', lowerBodyGeo, matCapsule);
    lowerBody.position.set(0, micCenterY - bodyH * 0.2, micCenterZ);
    micOffset.add(lowerBody);
    lowerBodyGeo.dispose();

    // Sound grille wire mesh dome (the upper mesh section)
    const domeH = L.micCapsuleH * 0.45;
    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.micCapsuleR * 0.94, 0],
        [L.micCapsuleR * 0.95, domeH * 0.45],
        [L.micCapsuleR * 0.8, domeH * 0.8],
        [L.micCapsuleR * 0.45, domeH * 0.96],
        [0, domeH],
    ], 12);
    const upperDome = makeMesh('mic_grille_mesh', domeGeo, matMesh);
    upperDome.position.set(0, lowerBody.position.y + bodyH * 0.5 - 0.001 * S, micCenterZ);
    micOffset.add(upperDome);
    domeGeo.dispose();

    // Central brass band wrapping around the middle connection of capsule
    const bandH = 0.008 * S;
    const bandGeo = makeLatheProfile([[L.micCapsuleR * 1.03, -bandH * 0.5], [L.micCapsuleR * 1.03, bandH * 0.5], [0, bandH * 0.5]], 12);
    const centerBand = makeMesh('mic_capsule_band', bandGeo, matFinish);
    centerBand.position.set(0, lowerBody.position.y + bodyH * 0.5, micCenterZ);
    micOffset.add(centerBand);
    bandGeo.dispose();

    // Front retro logo plaque on the lower body
    const badgeW = 0.016 * S;
    const badgeH = 0.024 * S;
    const badgeThick = 0.004 * S;
    const brandBadge = makeMesh('mic_brand_badge', makeRoundedBox(badgeW, badgeH, badgeThick, 0.002 * S, 1, 2.5), matFinish);
    brandBadge.position.set(0, lowerBody.position.y + 0.01 * S, micCenterZ + L.micCapsuleR * 0.96);
    micOffset.add(brandBadge);

    // Glowing On/Off status indicator ring inside the brand badge
    const lightRingGeo = makeLatheProfile([[0.003 * S, 0], [0.0045 * S, 0.0015 * S], [0, 0.0015 * S]], 8);
    const statusLight = makeMesh('mic_status_glow_light', lightRingGeo, matGlow);
    statusLight.position.set(0, brandBadge.position.y - 0.004 * S, brandBadge.position.z + badgeThick * 0.5);
    statusLight.rotation.x = Math.PI / 2;
    micOffset.add(statusLight);
    lightRingGeo.dispose();

    // 6. Pop Filter Structure (Optional feature block)
    if (hasPopFilter) {
        const filterArmZ = micCenterZ + L.micCapsuleR * 1.75;
        const filterY = upperDome.position.y + domeH * 0.45;

        // Attachment clamp seated on the shock mount inner ring
        const filterClamp = makeMesh('mic_pop_filter_clamp', makeRoundedBox(0.018 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.5), matBase);
        filterClamp.position.set(0, -L.shockRingW * 0.45, micCenterZ + innerRingR);
        micOffset.add(filterClamp);

        // Gooseneck articulated clamp arm (stylized curving bridge)
        makeStrutBetween('mic_gooseneck_arm_base', 
            [0, -L.shockRingW * 0.45, micCenterZ + innerRingR],
            [0, -L.shockRingW * 0.6, filterArmZ - 0.04 * S],
            0.004 * S, matBase, { parent: micOffset }
        );
        makeStrutBetween('mic_gooseneck_arm_bend',
            [0, -L.shockRingW * 0.6, filterArmZ - 0.04 * S],
            [0, filterY, filterArmZ],
            0.0035 * S, matBase, { parent: micOffset }
        );

        // Double circular screen frame
        const filterRingR = 0.034 * S;
        const filterRingW = 0.006 * S;
        const filterRingGeo = makeLatheProfile([
            [filterRingR - filterRingW, -0.003 * S],
            [filterRingR, -0.003 * S],
            [filterRingR, 0.003 * S],
            [filterRingR - filterRingW, 0.003 * S],
            [filterRingR - filterRingW, -0.003 * S]
        ], 12);
        const popFrame = makeMesh('mic_pop_screen_frame', filterRingGeo, matFinish);
        popFrame.position.set(0, filterY, filterArmZ);
        micOffset.add(popFrame);
        filterRingGeo.dispose();

        // Inner micro-weave nylon sheet inside the pop filter screen frame
        const popScreenGeo = makeLatheProfile([[0, 0], [filterRingR - filterRingW * 0.8, 0], [filterRingR - filterRingW * 0.8, 0.001 * S], [0, 0.001 * S]], 10);
        const popScreen = makeMesh('mic_pop_screen_mesh', popScreenGeo, matMesh);
        popScreen.position.set(0, filterY, filterArmZ - 0.0005 * S);
        micOffset.add(popScreen);
        popScreenGeo.dispose();
    }

    // 7. Audio output XLR cord trailing from the bottom of the capsule
    const cordCurvePoints = [
        new THREE.Vector3(0, lowerBody.position.y - bodyH * 0.42, micCenterZ),
        new THREE.Vector3(0, lowerBody.position.y - bodyH * 1.1, micCenterZ + 0.02 * S),
        new THREE.Vector3(0.01 * S, 0.12 * S, micCenterZ * 0.5),
        new THREE.Vector3(0.04 * S, 0.01 * S, L.baseR * 0.8)
    ];
    const cordGeo = makeLoftSurface(cordCurvePoints, [
        { t: 0, profile: 'circle', scale: 0.006 * S },
        { t: 0.2, profile: 'circle', scale: 0.005 * S },
        { t: 1.0, profile: 'circle', scale: 0.0045 * S }
    ], { closed: false, tubularSeg: 12, radialSeg: 6 });
    const connectionCable = makeMesh('mic_xlr_cable', cordGeo, matBase);
    micOffset.add(connectionCable);

    // Sockets for attachment systems
    addSocket('mic_top_audio_in', upperDome, [0, domeH, 0], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('cable_connector', lowerBody, [0, -bodyH * 0.5, 0], [0, 0, 0], { accepts: ['pipe_port'] });

    // Standard high-efficiency box colliders for spatial safety & placement
    addAutoCollider(animGroup, { name: 'col_mic_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}