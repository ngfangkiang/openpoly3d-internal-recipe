// Asset: factory_curved_conveyor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'factory_curved_conveyor',
    name: 'Factory Curved Conveyor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'conveyor_curve'],
    sceneTags: ['factory', 'conveyor', 'curved', 'machinery', 'industrial', 'automation', 'logistics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'cleanroom_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rollerCount: { type: 'number', group: 'proportion', default: 9, min: 7, max: 13, step: 2 },
        hasGuardRails: { type: 'boolean', group: 'structure', default: true },
        hasSensorArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Curve',
            values: { colorway: 'hazard_yellow', accentColor: '', rollerCount: 9, hasGuardRails: true, hasSensorArch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Roller',
            values: { colorway: 'factory_steel', accentColor: '', rollerCount: 7, hasGuardRails: false, hasSensorArch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Cleanroom Line',
            values: { colorway: 'cleanroom_teal', accentColor: '', rollerCount: 13, hasGuardRails: true, hasSensorArch: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Scanner',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', rollerCount: 11, hasGuardRails: true, hasSensorArch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Guarded',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', rollerCount: 9, hasGuardRails: true, hasSensorArch: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['factory_straight_conveyor', 'factory_robotic_arm', 'factory_pallet_wrapper', 'factory_sorting_chute'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'cleanroom_teal'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rollerCount = clampInt(options.rollerCount, 7, 13, 9);
    const hasGuardRails = options.hasGuardRails !== undefined ? Boolean(options.hasGuardRails) : true;
    const hasSensorArch = options.hasSensorArch !== undefined ? Boolean(options.hasSensorArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rollerCount, hasGuardRails, hasSensorArch, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { frame: '#D99B26', housing: '#3A414A', roller: '#B8C4D0', gear: '#D4A24C', rubber: '#282C34', trim: '#C93B4B', glow: '#00E5FF' },
        factory_steel: { frame: '#4A5668', housing: '#2F353F', roller: '#C8D2DC', gear: '#B8C4D0', rubber: '#23272F', trim: '#E07A22', glow: '#FF9E2C' },
        cleanroom_teal: { frame: '#2E6E6B', housing: '#34414B', roller: '#DCE4EC', gear: '#D4A24C', rubber: '#262C33', trim: '#3B8C5A', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rollerCount,
        arcHalf: Math.PI * 0.25,
        cz: -0.82 * S,
        rMid: 1.02 * S,
        beltW: 0.64 * S,
        rIn: 0.70 * S,
        rOut: 1.34 * S,
        deckY: 0.78 * S,
        railH: 0.14 * S,
        railW: 0.065 * S,
        bedThick: 0.055 * S,
        legPostW: 0.072 * S,
        rFoot: 0.062 * S,
        footH: 0.042 * S,
        rRollerIn: 0.030 * S,
        rRollerOut: 0.046 * S,
        rGuard: 0.018 * S,
        rGear: 0.17 * S,
        rRotor: 0.115 * S,
        rGauge: 0.072 * S,
        motorY: 0.43 * S,
        motorZ: -0.30 * S
    });

    const smooth = roleProfile.smoothness || 2.4;
    const bevSeg = roleProfile.bevelSegments || 2;

    const matFrame = makeMat('mat_conv_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_conv_housing', 'secondary_trim', {
        color: pal.housing, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matRoller = makeMat('mat_conv_roller', 'metal_hardware', {
        color: pal.roller, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'uniform'
    });
    const matGear = makeMat('mat_conv_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_conv_rotor', 'metal_hardware', {
        color: pal.roller, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_conv_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_conv_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.38, metalness: 0.14
    });
    const matGlow = makeMat('mat_conv_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerMaterialEffect(matRubber, { scrollUV: [0, 0.32] });

    const matGauge = makeCanvasDecal('mat_conv_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.7);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.7, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.29);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.48);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });

    const matHazard = makeCanvasDecal('mat_conv_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB308';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 56, h);
            ctx2d.lineTo(i * 56 + 28, h);
            ctx2d.lineTo(i * 56 + 60, 0);
            ctx2d.lineTo(i * 56 + 32, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
        ctx2d.strokeStyle = '#EAB308';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(w * 0.22, h * 0.16, w * 0.56, h * 0.68);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LINE-04 CURVE', w * 0.5, h * 0.62, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conv_frame) matByName.mat_conv_frame.color.set(p.frame);
        if (matByName.mat_conv_housing) matByName.mat_conv_housing.color.set(p.housing);
        if (matByName.mat_conv_roller) matByName.mat_conv_roller.color.set(p.roller);
        if (matByName.mat_conv_gear) matByName.mat_conv_gear.color.set(p.gear);
        if (matByName.mat_conv_rotor) matByName.mat_conv_rotor.color.set(p.roller);
        if (matByName.mat_conv_trim) matByName.mat_conv_trim.color.set(p.trim);
        if (matByName.mat_conv_glow) {
            matByName.mat_conv_glow.color.set(g);
            setDayEmissive(matByName.mat_conv_glow, g, 0.35);
            setNightEmissive(matByName.mat_conv_glow, g, 1.55);
        }
        if (matByName.mat_conv_gauge) {
            setDayEmissive(matByName.mat_conv_gauge, g, 0.20);
            setNightEmissive(matByName.mat_conv_gauge, g, 1.10);
        }
    });

    const arcPts = (radius, yVal, segs, phiStart = -L.arcHalf, phiEnd = L.arcHalf) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const phi = phiStart + t * (phiEnd - phiStart);
            pts.push([radius * Math.sin(phi), yVal, L.cz + radius * Math.cos(phi)]);
        }
        return pts;
    };

    const arcSegs = lodSeg(18, 12);

    // Primary Massing: Curved under-deck bed pan & inner/outer C-channel rails
    const bedGeo = makeLoftSurface(
        arcPts(L.rMid, L.deckY - L.bedThick * 0.55, arcSegs),
        [
            { t: 0, profile: 'rect', scaleX: L.bedThick, scaleY: L.beltW + 0.02 * S },
            { t: 1, profile: 'rect', scaleX: L.bedThick, scaleY: L.beltW + 0.02 * S }
        ],
        { tubularSeg: arcSegs, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    const bedMesh = markNamedPart(makeMesh('conv_curved_bed_pan', bedGeo, matRubber));
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const outerRailGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        arcPts(L.rOut + L.railW * 0.45, L.deckY, arcSegs),
        [
            { t: 0, profile: 'rect', scaleX: L.railH, scaleY: L.railW },
            { t: 1, profile: 'rect', scaleX: L.railH, scaleY: L.railW }
        ],
        { tubularSeg: arcSegs, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: false }
    ));
    const outerRail = markNamedPart(makeMesh('conv_outer_side_rail', outerRailGeo, matFrame));
    animGroup.add(outerRail);
    outerRailGeo.dispose();

    const innerRailGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        arcPts(L.rIn - L.railW * 0.45, L.deckY, arcSegs),
        [
            { t: 0, profile: 'rect', scaleX: L.railH, scaleY: L.railW },
            { t: 1, profile: 'rect', scaleX: L.railH, scaleY: L.railW }
        ],
        { tubularSeg: arcSegs, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: false }
    ));
    const innerRail = markNamedPart(makeMesh('conv_inner_side_rail', innerRailGeo, matFrame));
    animGroup.add(innerRail);
    innerRailGeo.dispose();

    const stiffBeamGeo = makeLoftSurface(
        arcPts(L.rMid, L.deckY - L.bedThick - 0.042 * S, arcSegs),
        [
            { t: 0, profile: 'rect', scaleX: 0.068 * S, scaleY: 0.12 * S },
            { t: 1, profile: 'rect', scaleX: 0.068 * S, scaleY: 0.12 * S }
        ],
        { tubularSeg: arcSegs, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: false }
    );
    animGroup.add(markNamedPart(makeMesh('conv_under_spine_beam', stiffBeamGeo, matHousing)));
    stiffBeamGeo.dispose();

    // Entry & Exit End Bumper Plates + Transfer Flanges
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.railH + 0.012 * S, L.beltW + L.railW * 2.1, 0.012 * S, bevSeg, smooth));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const phi = sgn * L.arcHalf;
        const endGroup = makeGroup(`conv_end_frame_${idx === 0 ? 'a' : 'b'}`);
        endGroup.position.set(0, 0, L.cz);
        endGroup.rotation.y = phi;
        const bumper = markNamedPart(makeMesh(`conv_end_bumper_${idx === 0 ? 'a' : 'b'}`, bumperGeo, matHousing));
        bumper.position.set(0, L.deckY, L.rMid);
        endGroup.add(bumper);
        animGroup.add(endGroup);
    }
    bumperGeo.dispose();

    // Tapered Live Rollers arrayed radially along the 90-degree curve
    const rollerLen = L.beltW + 0.036 * S;
    const rollerGeo = makeLatheProfile([
        [0, 0],
        [L.rRollerIn * 0.55, 0],
        [L.rRollerIn * 0.55, 0.022 * S],
        [L.rRollerIn, 0.028 * S],
        [L.rRollerOut, rollerLen - 0.028 * S],
        [L.rRollerOut * 0.55, rollerLen - 0.022 * S],
        [L.rRollerOut * 0.55, rollerLen],
        [0, rollerLen]
    ], lodSeg(12, 8));
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    for (let i = 0; i < L.rollerCount; i++) {
        const frac = (i + 0.5) / L.rollerCount;
        const phi = -L.arcHalf + frac * (L.arcHalf * 2);
        const sinP = Math.sin(phi);
        const cosP = Math.cos(phi);
        const rStart = L.rIn - 0.018 * S;
        const roller = makeMesh(`conv_tapered_roller_${i + 1}`, rollerGeo, matRoller);
        roller.position.set(rStart * sinP, L.deckY + 0.018 * S, L.cz + rStart * cosP);
        dirVec.set(sinP, 0, cosP).normalize();
        roller.quaternion.setFromUnitVectors(upVec, dirVec);
        animGroup.add(roller);
    }
    rollerGeo.dispose();

    // 3 Heavy-Duty H-Frame Support Leg Assemblies
    const legH = L.deckY - L.railH * 0.35;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legPostW, legH, L.legPostW, 0.014 * S, bevSeg, smooth));
    const footGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot, L.footH * 0.45],
        [L.rFoot * 0.62, L.footH],
        [0, L.footH]
    ], lodSeg(12, 8));
    const crossLen = (L.rOut - L.rIn) + L.railW * 0.9;
    const crossGeo = makeRoundedBox(0.056 * S, 0.058 * S, crossLen, 0.010 * S, 1, smooth);
    const bracketGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.10 * S, 0.008 * S, 1, smooth);

    const legAngles = [-L.arcHalf + 0.08, 0, L.arcHalf - 0.08];
    const legTags = ['entry', 'center', 'exit'];
    for (let i = 0; i < legAngles.length; i++) {
        const legGrp = makeGroup(`conv_leg_frame_${legTags[i]}`);
        legGrp.position.set(0, 0, L.cz);
        legGrp.rotation.y = legAngles[i];
        const zIn = L.rIn - L.railW * 0.42;
        const zOut = L.rOut + L.railW * 0.42;

        const postIn = markNamedPart(makeMesh(`conv_leg_post_${legTags[i]}_in`, postGeo, matHousing));
        postIn.position.set(0, legH * 0.5 + L.footH * 0.5, zIn);
        const postOut = markNamedPart(makeMesh(`conv_leg_post_${legTags[i]}_out`, postGeo, matHousing));
        postOut.position.set(0, legH * 0.5 + L.footH * 0.5, zOut);

        const footIn = makeMesh(`conv_leg_foot_${legTags[i]}_in`, footGeo, matRubber);
        footIn.position.set(0, 0, zIn);
        const footOut = makeMesh(`conv_leg_foot_${legTags[i]}_out`, footGeo, matRubber);
        footOut.position.set(0, 0, zOut);

        const cross = makeMesh(`conv_leg_crossbar_${legTags[i]}`, crossGeo, matFrame);
        cross.position.set(0, 0.24 * S, L.rMid);

        const brkIn = makeMesh(`conv_leg_bracket_${legTags[i]}_in`, bracketGeo, matFrame);
        brkIn.position.set(0, L.deckY - L.railH * 0.52, zIn);
        const brkOut = makeMesh(`conv_leg_bracket_${legTags[i]}_out`, bracketGeo, matFrame);
        brkOut.position.set(0, L.deckY - L.railH * 0.52, zOut);

        legGrp.add(postIn, postOut, footIn, footOut, cross, brkIn, brkOut);
        makeStrutBetween(`conv_leg_gusset_${legTags[i]}_in`, [0, 0.25 * S, zIn + 0.14 * S], [0, L.deckY - L.railH * 0.45, zIn + 0.01 * S], 0.022 * S, matHousing, { embed: 0.02 * S, parent: legGrp });
        makeStrutBetween(`conv_leg_gusset_${legTags[i]}_out`, [0, 0.25 * S, zOut - 0.14 * S], [0, L.deckY - L.railH * 0.45, zOut - 0.01 * S], 0.022 * S, matHousing, { embed: 0.02 * S, parent: legGrp });
        animGroup.add(legGrp);
    }
    postGeo.dispose();
    footGeo.dispose();
    crossGeo.dispose();
    bracketGeo.dispose();

    // Inner-Curve Electric Drive Motor & Gearbox Unit (Back-3/4 Hero Detail)
    const gearbox = markNamedPart(makeMesh(
        'conv_drive_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.26 * S, 0.026 * S, bevSeg, smooth)),
        matHousing
    ));
    gearbox.position.set(0.06 * S, L.motorY, L.motorZ);
    animGroup.add(gearbox);

    const motorPlinth = makeMesh('conv_motor_plinth', makeRoundedBox(0.46 * S, 0.075 * S, 0.32 * S, 0.014 * S, 1, smooth), matRubber);
    motorPlinth.position.set(0, 0.0375 * S, L.motorZ);
    animGroup.add(motorPlinth);
    makeStrutBetween('conv_motor_pedestal_l', [0.14 * S, 0.06 * S, L.motorZ], [0.14 * S, L.motorY - 0.12 * S, L.motorZ], 0.032 * S, matHousing, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('conv_motor_pedestal_r', [-0.14 * S, 0.06 * S, L.motorZ], [-0.14 * S, L.motorY - 0.12 * S, L.motorZ], 0.032 * S, matHousing, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('conv_drive_shaft_bridge', [0.06 * S, L.motorY + 0.10 * S, L.motorZ + 0.08 * S], [0.06 * S, L.deckY - 0.06 * S, L.cz + L.rIn - 0.02 * S], 0.034 * S, matRoller, { embed: 0.025 * S, parent: animGroup });

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.122 * S, 0.04 * S], [0.122 * S, 0.22 * S], [0.105 * S, 0.25 * S], [0, 0.25 * S]
    ], lodSeg(14, 10));
    barrelGeo.rotateZ(Math.PI * 0.5);
    const motorBarrel = markNamedPart(makeMesh('conv_drive_motor_barrel', barrelGeo, matFrame));
    motorBarrel.position.set(-0.04 * S, L.motorY, L.motorZ);
    animGroup.add(motorBarrel);
    barrelGeo.dispose();

    const finGeo = makeRoundedBox(0.016 * S, 0.26 * S, 0.26 * S, 0.005 * S, 1, smooth);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`conv_motor_fin_${f + 1}`, finGeo, matHousing);
        fin.position.set(-0.11 * S - f * 0.036 * S, L.motorY, L.motorZ);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Rotary Rig Pivot 1: External Machined Spur Drive Gear (Z-axis, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.06 * S, L.motorY, L.motorZ - 0.165 * S], {
        role: 'drive_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.056 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('conv_drive_spur_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.042 * S], [0.058 * S, -0.042 * S], [0.058 * S, 0.042 * S], [0, 0.042 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('conv_drive_gear_hub', gearHubGeo, matHousing));
    gearHubGeo.dispose();

    // Rotary Rig Pivot 2: Motor Cooling Flywheel Rotor (X-axis, radial_x AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-0.31 * S, L.motorY, L.motorZ], {
        role: 'motor_flywheel', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 38, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const flywheelGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rRotor, -0.028 * S], [L.rRotor, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(14, 10));
    flywheelGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('conv_motor_flywheel', flywheelGeo, matRotor)));
    flywheelGeo.dispose();
    const spokeGeo = makeRoundedBox(0.068 * S, L.rRotor * 1.65, 0.024 * S, 0.006 * S, 1, smooth);
    const sp1 = makeMesh('conv_flywheel_spoke_1', spokeGeo, matHousing);
    const sp2 = makeMesh('conv_flywheel_spoke_2', spokeGeo, matHousing);
    sp2.rotation.x = Math.PI * 0.5;
    rotorPivot.add(sp1, sp2);
    spokeGeo.dispose();

    // Operator Control Console (Asymmetric Hero Accent on Front-Left Outer Rail)
    const ctrlPhi = 0.24;
    const ctrlDist = L.rOut + L.railW + 0.11 * S;
    const ctrlX = ctrlDist * Math.sin(ctrlPhi);
    const ctrlZ = L.cz + ctrlDist * Math.cos(ctrlPhi);
    const ctrlGroup = makeGroup('conv_control_console_grp');
    ctrlGroup.position.set(ctrlX, L.deckY + 0.06 * S, ctrlZ);
    ctrlGroup.rotation.y = ctrlPhi;

    const ctrlBox = markNamedPart(makeMesh(
        'conv_control_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.30 * S, 0.15 * S, 0.022 * S, bevSeg, smooth)),
        matHousing
    ));
    ctrlGroup.add(ctrlBox);

    const ctrlArm = makeMesh('conv_control_mount_arm', makeRoundedBox(0.08 * S, 0.08 * S, 0.16 * S, 0.012 * S, 1, smooth), matFrame);
    ctrlArm.position.set(0, -0.06 * S, -0.11 * S);
    ctrlGroup.add(ctrlArm);

    const dialGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.024 * S], [0, 0.024 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('conv_speed_gauge_bezel', dialGeo, matRoller);
    dialBezel.position.set(-0.045 * S, 0.055 * S, 0.072 * S);
    ctrlGroup.add(dialBezel);
    dialGeo.dispose();

    mountSurfaceDecal('conv_speed_gauge_face', dialBezel, matGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: ctrlGroup
    });

    const estopBase = makeMesh('conv_estop_collar', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.022 * S], [0, 0.022 * S]], 12), matFrame);
    estopBase.rotation.x = Math.PI * 0.5;
    estopBase.position.set(0.065 * S, -0.055 * S, 0.072 * S);
    const estopCap = makeMesh('conv_estop_button', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.034 * S, 0.018 * S], [0.030 * S, 0.036 * S], [0, 0.038 * S]], 12), matTrim);
    estopCap.rotation.x = Math.PI * 0.5;
    estopCap.position.set(0.065 * S, -0.055 * S, 0.086 * S);
    const ledPill = makeMesh('conv_panel_led', makeRoundedBox(0.075 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, smooth), matGlow, false);
    ledPill.position.set(0.055 * S, 0.065 * S, 0.078 * S);
    ctrlGroup.add(estopBase, estopCap, ledPill);
    animGroup.add(ctrlGroup);

    // Hazard Plate on Front-Right Outer Rail (Opposite Console for Balanced Focal Read)
    const platePhi = -0.26;
    const plateDist = L.rOut + L.railW * 0.96;
    const hazardPlate = markNamedPart(makeMesh(
        'conv_hazard_nameplate',
        makeRoundedBox(0.36 * S, 0.095 * S, 0.018 * S, 0.006 * S, 1, smooth),
        matHousing
    ));
    hazardPlate.position.set(plateDist * Math.sin(platePhi), L.deckY, L.cz + plateDist * Math.cos(platePhi));
    hazardPlate.rotation.y = platePhi;
    animGroup.add(hazardPlate);
    mountSurfaceDecal('conv_hazard_decal', hazardPlate, matHazard, [0.33 * S, 0.082 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Armored Braided Power Conduit linking Motor Gearbox to Control Console
    const conduitGeo = makeTaperedTube([
        [0.14 * S, L.motorY - 0.06 * S, L.motorZ + 0.08 * S],
        [0.24 * S, 0.34 * S, L.cz + L.rMid * 0.85],
        [ctrlX * 0.90, 0.46 * S, ctrlZ * 0.88],
        [ctrlX, L.deckY - 0.06 * S, ctrlZ]
    ], 0.022 * S, 14, 8);
    animGroup.add(makeMesh('conv_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // Structural Knob 1: Elevated Tubular Safety Guard Rails + Stanchions
    if (hasGuardRails) {
        const guardY = L.deckY + 0.165 * S;
        const guardOutGeo = makeLoftSurface(
            arcPts(L.rOut + L.railW * 0.45, guardY, arcSegs),
            [{ t: 0, profile: 'circle', scale: L.rGuard }, { t: 1, profile: 'circle', scale: L.rGuard }],
            { tubularSeg: arcSegs, radialSeg: 8, normalHint: [0, 1, 0] }
        );
        const guardInGeo = makeLoftSurface(
            arcPts(L.rIn - L.railW * 0.45, guardY, arcSegs),
            [{ t: 0, profile: 'circle', scale: L.rGuard }, { t: 1, profile: 'circle', scale: L.rGuard }],
            { tubularSeg: arcSegs, radialSeg: 8, normalHint: [0, 1, 0] }
        );
        animGroup.add(
            markNamedPart(makeMesh('conv_guard_rail_outer', guardOutGeo, matRoller)),
            markNamedPart(makeMesh('conv_guard_rail_inner', guardInGeo, matRoller))
        );
        guardOutGeo.dispose();
        guardInGeo.dispose();

        const stanchionGeo = makeRoundedBox(0.028 * S, 0.18 * S, 0.032 * S, 0.006 * S, 1, smooth);
        for (let s = 0; s < 5; s++) {
            const phi = -L.arcHalf + 0.06 + (s / 4) * (L.arcHalf * 2 - 0.12);
            const sinP = Math.sin(phi);
            const cosP = Math.cos(phi);
            for (const [sideTag, rad] of [['in', L.rIn - L.railW * 0.45], ['out', L.rOut + L.railW * 0.45]]) {
                const post = makeMesh(`conv_guard_stanchion_${sideTag}_${s + 1}`, stanchionGeo, matHousing);
                post.position.set(rad * sinP, L.deckY + 0.09 * S, L.cz + rad * cosP);
                post.rotation.y = phi;
                animGroup.add(post);
            }
        }
        stanchionGeo.dispose();
    }

    // Structural Knob 2: Overhead Barcode / Photo-Eye Scanner Gantry Arch
    if (hasSensorArch) {
        const archH = 0.56 * S;
        const archTopY = L.deckY + archH;
        const zIn = L.cz + L.rIn - L.railW * 0.45;
        const zOut = L.cz + L.rOut + L.railW * 0.45;
        const archSpanZ = zOut - zIn + 0.12 * S;

        const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, archH, 0.088 * S, 0.016 * S, bevSeg, smooth));
        const towerIn = markNamedPart(makeMesh('conv_arch_tower_in', towerGeo, matFrame));
        towerIn.position.set(0, L.deckY + archH * 0.5, zIn);
        const towerOut = markNamedPart(makeMesh('conv_arch_tower_out', towerGeo, matFrame));
        towerOut.position.set(0, L.deckY + archH * 0.5, zOut);
        towerGeo.dispose();

        const bridgeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.16 * S, 0.13 * S, archSpanZ, 0.024 * S, 0.026 * S, 0.014 * S, { upAxis: '-y' }));
        const bridge = markNamedPart(makeMesh('conv_scanner_bridge', bridgeGeo, matHousing));
        bridge.position.set(0, archTopY, L.cz + L.rMid);
        bridgeGeo.dispose();

        const scanLens = makeMesh('conv_scanner_optical_bar', makeRoundedBox(0.058 * S, 0.022 * S, L.beltW * 0.84, 0.006 * S, 1, smooth), matGlow, false);
        scanLens.position.set(0, archTopY - 0.056 * S, L.cz + L.rMid);

        const beaconBase = makeMesh('conv_arch_beacon_base', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, 0.055 * S], [0, 0.055 * S]], 12), matHousing);
        beaconBase.position.set(0, archTopY + 0.062 * S, zOut - 0.05 * S);
        const beaconDome = makeMesh('conv_arch_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlow, false);
        beaconDome.position.set(0, archTopY + 0.125 * S, zOut - 0.05 * S);

        animGroup.add(towerIn, towerOut, bridge, scanLens, beaconBase, beaconDome);
    }

    // Standard Coupling Sockets (Entry & Exit Conveyor Ports)
    const sin45 = Math.sin(L.arcHalf);
    const cos45 = Math.cos(L.arcHalf);
    addSocket('port_a', animGroup, [-L.rMid * sin45, L.deckY, L.cz + L.rMid * cos45], [0, -Math.PI * 0.75, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rMid * sin45, L.deckY, L.cz + L.rMid * cos45], [0, Math.PI * 0.75, 0], { accepts: ['pipe_port'] });

    // Analytical Physics Colliders
    addAutoCollider([bedMesh, outerRail, innerRail], { name: 'col_conveyor_deck', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([gearbox, motorBarrel, motorPlinth], { name: 'col_drive_motor', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}