// Asset: tall_metal_bar_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama (with seat_swivel_pivot)
// Proportions: Industrial bistro splayed 4-leg metal frame, circular footrest, swiveling tufted leather seat & optional curved backrest

export const meta = {
    id: 'tall_metal_bar_stool',
    name: 'Tall Metal Bar Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'swivel_seat', 'footrest_support'],
    sceneTags: ['bar_stool', 'stool', 'metal', 'furniture', 'interior', 'cafe', 'bistro', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gunmetal_cognac', options: ['gunmetal_cognac', 'brass_emerald', 'chrome_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.76, min: 0.64, max: 0.84, step: 0.04 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        swivelDeg: { type: 'number', group: 'state', default: 0, min: -45, max: 45, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gunmetal & Cognac Bistro',
            values: { colorway: 'gunmetal_cognac', accentColor: '', seatHeight: 0.76, hasBackrest: true, swivelDeg: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Counter Stool',
            values: { colorway: 'chrome_crimson', accentColor: '', seatHeight: 0.64, hasBackrest: false, swivelDeg: 0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Tall Brass Lounge Stool',
            values: { colorway: 'brass_emerald', accentColor: '', seatHeight: 0.84, hasBackrest: true, swivelDeg: 15, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'After-Hours Speakeasy',
            values: { colorway: 'gunmetal_cognac', accentColor: '#FF9E2C', seatHeight: 0.80, hasBackrest: true, swivelDeg: -30, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Backless Industrial Swivel',
            values: { colorway: 'brass_emerald', accentColor: '#00E5FF', seatHeight: 0.72, hasBackrest: false, swivelDeg: 30, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['bistro_high_bar_table', 'industrial_pendant_lamp', 'vintage_espresso_counter', 'wooden_cafe_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gunmetal_cognac', 'brass_emerald', 'chrome_crimson'], 'gunmetal_cognac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.64, 0.84, 0.76);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const swivelDeg = clamp(options.swivelDeg, -45, 45, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasBackrest, swivelDeg, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gunmetal_cognac: {
            frame: '#3A414A', hardware: '#D4A24C', leather: '#9C5A34',
            welt: '#6E3B1F', rubber: '#262A30', glow: '#FF9E2C', badgeBg: '#C8963E', badgeInk: '#2B2114'
        },
        brass_emerald: {
            frame: '#4B443B', hardware: '#D9AE59', leather: '#28664E',
            welt: '#1B4736', rubber: '#23262A', glow: '#FFE082', badgeBg: '#D9AE59', badgeInk: '#1F1B14'
        },
        chrome_crimson: {
            frame: '#B8C4D0', hardware: '#D8E2EC', leather: '#B83242',
            welt: '#7A1E29', rubber: '#2A2E35', glow: '#00E5FF', badgeBg: '#BCC8D4', badgeInk: '#202630'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gunmetal_cognac;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatH = seatHeight * S;
    const cushionH = 0.068 * S;
    const panH = 0.032 * S;
    const seatPanBotY = seatH - cushionH - panH;
    const hubH = 0.052 * S;
    const spindleTopY = seatPanBotY - hubH + 0.012 * S;
    const footrestY = seatH * 0.34;
    const rBaseFoot = 0.242 * S;
    const rTopLeg = 0.140 * S;
    const tFoot = footrestY / spindleTopY;
    const rFootRing = rBaseFoot + (rTopLeg - rBaseFoot) * tFoot;

    const L = strictLayout({
        S,
        seatH,
        cushionH,
        panH,
        seatPanBotY,
        hubH,
        spindleTopY,
        footrestY,
        rSeat: 0.195 * S,
        rBaseFoot,
        rTopLeg,
        rFootRing,
        rLegBot: 0.0145 * S,
        rLegTop: 0.0175 * S,
        rRingTube: 0.0135 * S,
        rSpindle: 0.024 * S,
        backTopY: panH + cushionH + 0.248 * S,
        backShellW: 0.31 * S,
        backShellH: 0.140 * S,
        swivelRad: (swivelDeg * Math.PI) / 180,
        hasBackrest
    });

    const matFrame = makeMat('mat_stool_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matHardware = makeMat('mat_stool_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_stool_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.02,
        microKind: 'leather'
    });
    const matWelt = makeMat('mat_stool_welt', 'secondary_trim', {
        color: pal.welt, roughness: 0.78, metalness: 0.02,
        microKind: 'leather'
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_stool_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.badgeInk;
        ctx.lineWidth = Math.max(4, Math.round(h * 0.055));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.badgeInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.fillText('IRONWORKS', w * 0.5, h * 0.38, w * 0.78);
        ctx.font = `bold ${Math.round(h * 0.20)}px monospace`;
        ctx.fillText('BISTRO NO. 04', w * 0.5, h * 0.68, w * 0.76);
    }, { width: 256, height: 112, roughness: 0.28, metalness: 0.54, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gunmetal_cognac;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_frame) matByName.mat_stool_frame.color.set(p.frame);
        if (matByName.mat_stool_hardware) matByName.mat_stool_hardware.color.set(p.hardware);
        if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.leather);
        if (matByName.mat_stool_welt) matByName.mat_stool_welt.color.set(p.welt);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.18);
            setNightEmissive(matByName.mat_stool_glow, g, 1.55);
        }
    });

    // 1. Splayed 4-Leg Metal Frame, Floor Glides & Brass Ferrules
    const glideGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.023 * S, 0.008 * S],
        [0.019 * S, 0.018 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.018 * S], [0.0175 * S, 0.018 * S], [0.0195 * S, 0.056 * S],
        [0.0165 * S, 0.060 * S], [0, 0.060 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, -0.016 * S], [0.021 * S, -0.016 * S], [0.023 * S, 0],
        [0.021 * S, 0.016 * S], [0, 0.016 * S]
    ], 10);

    const legTags = ['fl', 'bl', 'br', 'fr'];
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];

    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const tag = legTags[i];

        const botPt = [cx * L.rBaseFoot, 0.014 * S, cz * L.rBaseFoot];
        const midPt = [
            cx * (L.rBaseFoot * 0.48 + L.rTopLeg * 0.52),
            L.spindleTopY * 0.52,
            cz * (L.rBaseFoot * 0.48 + L.rTopLeg * 0.52)
        ];
        const topPt = [cx * L.rTopLeg, L.spindleTopY + 0.014 * S, cz * L.rTopLeg];

        const legMesh = markNamedPart(makeMesh(
            `stool_leg_${tag}`,
            makeTaperedTube([botPt, midPt, topPt], [L.rLegBot, (L.rLegBot + L.rLegTop) * 0.5, L.rLegTop], 10, 10),
            matFrame
        ));
        animGroup.add(legMesh);

        const glide = makeMesh(`stool_glide_${tag}`, glideGeo, matRubber);
        glide.position.set(cx * L.rBaseFoot, 0, cz * L.rBaseFoot);
        const ferrule = makeMesh(`stool_ferrule_${tag}`, ferruleGeo, matHardware);
        ferrule.position.set(cx * L.rBaseFoot, 0, cz * L.rBaseFoot);
        animGroup.add(glide, ferrule);

        // Welded sleeve at footrest ring intersection
        const ringCollar = makeMesh(`stool_footrest_collar_${tag}`, collarGeo, matHardware);
        ringCollar.position.set(cx * L.rFootRing, L.footrestY, cz * L.rFootRing);
        animGroup.add(ringCollar);

        // Radial spoke from central spindle collar to each leg at footrest height
        makeStrutBetween(
            `stool_footrest_spoke_${tag}`,
            [0, L.footrestY, 0],
            [cx * L.rFootRing, L.footrestY, cz * L.rFootRing],
            [0.011 * S, 0.010 * S],
            matFrame,
            { parent: animGroup, embed: 0.014 * S }
        );

        // Upper diagonal gusset brace from leg up into central spider hub
        const tGusset = (L.spindleTopY - 0.11 * S) / L.spindleTopY;
        const rGusset = L.rBaseFoot + (L.rTopLeg - L.rBaseFoot) * tGusset;
        makeStrutBetween(
            `stool_gusset_${tag}`,
            [cx * rGusset, L.spindleTopY - 0.11 * S, cz * rGusset],
            [cx * 0.032 * S, L.spindleTopY - 0.008 * S, cz * 0.032 * S],
            0.0095 * S,
            matFrame,
            { parent: animGroup, embed: 0.014 * S }
        );
    }
    glideGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();

    // 2. Circular Footrest Ring & Front Anti-Slip Knurled Tread
    const ringPts = [];
    const ringCount = 24;
    for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rFootRing, L.footrestY, Math.sin(a) * L.rFootRing]);
    }
    const footrestRing = markNamedPart(makeMesh(
        'stool_footrest_ring',
        makeTaperedTube(ringPts, L.rRingTube, 32, 10, { closed: true }),
        matHardware
    ));
    animGroup.add(footrestRing);

    const treadPts = [];
    for (let i = 0; i <= 8; i++) {
        const a = (0.30 + (i / 8) * 0.40) * Math.PI;
        treadPts.push([Math.cos(a) * L.rFootRing, L.footrestY, Math.sin(a) * L.rFootRing]);
    }
    const frontTread = makeMesh(
        'stool_footrest_tread_front',
        makeTaperedTube(treadPts, L.rRingTube * 1.24, 12, 10),
        matRubber
    );
    animGroup.add(frontTread);

    // 3. Central Threaded Spindle, Footrest Center Boss & Cast-Iron Swivel Spider Hub
    const spindleGeo = makeLatheProfile([
        [0, L.footrestY - 0.022 * S],
        [0.026 * S, L.footrestY - 0.022 * S],
        [0.032 * S, L.footrestY - 0.012 * S],
        [0.032 * S, L.footrestY + 0.014 * S],
        [L.rSpindle, L.footrestY + 0.022 * S],
        [L.rSpindle * 0.88, L.footrestY + 0.055 * S],
        [L.rSpindle * 1.06, L.footrestY + 0.085 * S],
        [L.rSpindle * 0.88, L.footrestY + 0.115 * S],
        [L.rSpindle * 1.06, L.footrestY + 0.145 * S],
        [L.rSpindle * 0.92, L.spindleTopY - 0.045 * S],
        [0.044 * S, L.spindleTopY - 0.035 * S],
        [0.048 * S, L.spindleTopY - 0.015 * S],
        [0.036 * S, L.spindleTopY + 0.010 * S],
        [0, L.spindleTopY + 0.010 * S]
    ], 14);
    const spindleMesh = markNamedPart(makeMesh('stool_central_spindle', spindleGeo, matFrame));
    animGroup.add(spindleMesh);
    spindleGeo.dispose();

    const heightCollarGeo = makeLatheProfile([
        [0, L.spindleTopY - 0.042 * S],
        [0.054 * S, L.spindleTopY - 0.042 * S],
        [0.058 * S, L.spindleTopY - 0.028 * S],
        [0.054 * S, L.spindleTopY - 0.014 * S],
        [0, L.spindleTopY - 0.014 * S]
    ], 14);
    const heightCollar = makeMesh('stool_height_lock_collar', heightCollarGeo, matHardware);
    animGroup.add(heightCollar);
    heightCollarGeo.dispose();

    const spiderGeo = makeLatheProfile([
        [0, L.spindleTopY - 0.008 * S],
        [L.rTopLeg + 0.018 * S, L.spindleTopY - 0.008 * S],
        [L.rTopLeg + 0.022 * S, L.spindleTopY + 0.012 * S],
        [L.rTopLeg * 0.72, L.seatPanBotY + 0.010 * S],
        [0, L.seatPanBotY + 0.010 * S]
    ], 16);
    const spiderMesh = markNamedPart(makeMesh('stool_swivel_spider_hub', spiderGeo, matFrame));
    animGroup.add(spiderMesh);
    spiderGeo.dispose();

    // 4. Articulated Swivel Seat Assembly (Zeroed Rest Pose + Offset Sink)
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.seatPanBotY, 0], {
        role: 'seat_swivel',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));
    const seatSwivelOff = makeOffsetGroup(seatSwivelPivot, 'seat_swivel_offset', { rot: [0, L.swivelRad, 0] });

    // Stamped steel seat pan with rolled rim
    const panGeo = makeLatheProfile([
        [0, 0],
        [L.rSeat * 0.78, 0],
        [L.rSeat * 0.96, 0.008 * S],
        [L.rSeat * 1.03, L.panH * 0.55],
        [L.rSeat * 1.03, L.panH],
        [L.rSeat * 0.98, L.panH + 0.006 * S],
        [0, L.panH + 0.006 * S]
    ], 24);
    const seatPan = markNamedPart(makeMesh('stool_seat_pan', panGeo, matFrame));
    seatSwivelOff.add(seatPan);
    panGeo.dispose();

    // Under-seat localized bistro LED accent ring
    const glowRingPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        glowRingPts.push([Math.cos(a) * L.rSeat * 0.80, -0.004 * S, Math.sin(a) * L.rSeat * 0.80]);
    }
    const ledRing = makeMesh(
        'stool_underseat_led_ring',
        makeTaperedTube(glowRingPts, 0.0065 * S, 24, 8, { closed: true }),
        matGlow,
        false
    );
    seatSwivelOff.add(ledRing);

    // 8 chunky 1.5x brass rim rivets around the steel seat pan
    const rivetGeo = new THREE.SphereGeometry(0.0072 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rivet = makeMesh(`stool_pan_rivet_${i + 1}`, rivetGeo, matHardware);
        rivet.position.set(Math.cos(a) * (L.rSeat * 1.028), L.panH * 0.58, Math.sin(a) * (L.rSeat * 1.028));
        seatSwivelOff.add(rivet);
    }
    rivetGeo.dispose();

    // Plump sculpted leather cushion + stitched welt piping + center tuft button
    const cushionGeo = makeLatheProfile([
        [0, L.panH * 0.85],
        [L.rSeat * 0.96, L.panH * 0.85],
        [L.rSeat * 1.01, L.panH + L.cushionH * 0.25],
        [L.rSeat * 0.99, L.panH + L.cushionH * 0.65],
        [L.rSeat * 0.88, L.panH + L.cushionH * 0.92],
        [L.rSeat * 0.50, L.panH + L.cushionH * 0.99],
        [0.022 * S, L.panH + L.cushionH * 0.93],
        [0, L.panH + L.cushionH * 0.91]
    ], 24);
    const cushionMesh = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matLeather));
    seatSwivelOff.add(cushionMesh);
    cushionGeo.dispose();

    const weltPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        weltPts.push([Math.cos(a) * L.rSeat * 0.935, L.panH + L.cushionH * 0.81, Math.sin(a) * L.rSeat * 0.935]);
    }
    const weltMesh = makeMesh(
        'stool_cushion_piping',
        makeTaperedTube(weltPts, 0.0075 * S, 28, 8, { closed: true }),
        matWelt
    );
    seatSwivelOff.add(weltMesh);

    const tuftGeo = makeLatheProfile([
        [0, L.panH + L.cushionH * 0.89],
        [0.018 * S, L.panH + L.cushionH * 0.89],
        [0.019 * S, L.panH + L.cushionH * 0.96],
        [0.011 * S, L.panH + L.cushionH * 1.01],
        [0, L.panH + L.cushionH * 1.02]
    ], 12);
    const tuftBtn = makeMesh('stool_cushion_tuft_button', tuftGeo, matWelt);
    seatSwivelOff.add(tuftBtn);
    tuftGeo.dispose();

    // Asymmetric right-side brass swivel tension adjustment handle
    makeStrutBetween(
        'stool_tension_lever_arm',
        [-L.rSeat * 0.55, -0.006 * S, 0.02 * S],
        [-L.rSeat * 1.08, -0.022 * S, 0.03 * S],
        0.0075 * S,
        matHardware,
        { parent: seatSwivelOff, embed: 0.012 * S }
    );
    const knobGeo = makeLatheProfile([
        [0, -0.012 * S], [0.015 * S, -0.010 * S], [0.017 * S, 0],
        [0.015 * S, 0.010 * S], [0, 0.012 * S]
    ], 10);
    const leverKnob = makeMesh('stool_tension_lever_knob', knobGeo, matRubber);
    leverKnob.position.set(-L.rSeat * 1.10, -0.024 * S, 0.03 * S);
    leverKnob.rotation.z = Math.PI * 0.5;
    seatSwivelOff.add(leverKnob);
    knobGeo.dispose();

    // 5. Optional Curved Low Industrial Backrest OR Backless Rear Grab Handle + Maker's Plaque
    if (L.hasBackrest) {
        const backZ = -L.rSeat - 0.038 * S;
        const backMidY = L.backTopY - L.backShellH * 0.5;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ux = sgn * 0.088 * S;

            const underBracket = makeMesh(
                `stool_back_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.5)),
                matFrame
            );
            underBracket.position.set(ux, -0.006 * S, -L.rSeat * 0.72);
            seatSwivelOff.add(underBracket);

            const uprightPts = [
                [ux, -0.004 * S, -L.rSeat * 0.62],
                [ux, 0.006 * S, -L.rSeat * 1.04],
                [ux * 1.06, L.panH + L.cushionH * 0.85, backZ - 0.014 * S],
                [ux * 1.10, backMidY + 0.025 * S, backZ - 0.004 * S]
            ];
            const upright = markNamedPart(makeMesh(
                `stool_back_upright_${tag}`,
                makeTaperedTube(uprightPts, [0.0135 * S, 0.0135 * S, 0.0125 * S, 0.0115 * S], 14, 10),
                matFrame
            ));
            seatSwivelOff.add(upright);

            for (const byOff of [-0.030 * S, 0.030 * S]) {
                const bolt = makeMesh(
                    `stool_back_bolt_${tag}_${byOff > 0 ? 'top' : 'bot'}`,
                    new THREE.SphereGeometry(0.0085 * S, 8, 6),
                    matHardware
                );
                bolt.position.set(ux * 1.08, backMidY + byOff, backZ - 0.014 * S);
                seatSwivelOff.add(bolt);
            }
        }

        // Curved stamped steel outer backrest shell (edges curve forward +Z to cradle sitter)
        const backShellGeo = makeCurvedPatch(L.backShellW, L.backShellH, 0.016 * S, -1.75, 0.14, { segX: 14, segY: 6, oval: 0.32 });
        const backShell = markNamedPart(makeMesh('stool_backrest_shell', backShellGeo, matFrame));
        backShell.position.set(0, backMidY, backZ);
        seatSwivelOff.add(backShell);

        // Plump curved leather lumbar pad nested cleanly on the +Z front face of the shell
        const lumbarGeo = makeCurvedPatch(L.backShellW * 0.90, L.backShellH * 0.84, 0.032 * S, -1.75, 0.10, { segX: 14, segY: 6, oval: 0.38 });
        const lumbarPad = markNamedPart(makeMesh('stool_backrest_pad', lumbarGeo, matLeather));
        lumbarPad.position.set(0, backMidY, backZ + 0.016 * S);
        seatSwivelOff.add(lumbarPad);

        // Embossed brass maker's plaque mounted proud on rear -Z center of backrest shell
        const plaqueFrame = makeMesh(
            'stool_rear_badge_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.038 * S, 0.010 * S, 0.004 * S, 2, 2.5)),
            matHardware
        );
        plaqueFrame.position.set(0, backMidY, backZ - 0.013 * S);
        seatSwivelOff.add(plaqueFrame);
        mountSurfaceDecal('stool_rear_badge_decal', plaqueFrame, matBadge, [0.080 * S, 0.030 * S], {
            face: '-z', surfaceOffset: 0.0035, conformToSurface: 'auto', parent: seatSwivelOff
        });
    } else {
        // Backless variant: rear stamped grab handle + compact rear brass badge on seat pan
        const grabPts = [
            [-0.068 * S, L.panH * 0.50, -L.rSeat * 0.96],
            [-0.056 * S, L.panH * 0.50, -L.rSeat * 1.18],
            [0, L.panH * 0.50, -L.rSeat * 1.22],
            [0.056 * S, L.panH * 0.50, -L.rSeat * 1.18],
            [0.068 * S, L.panH * 0.50, -L.rSeat * 0.96]
        ];
        const rearGrab = markNamedPart(makeMesh(
            'stool_rear_grab_handle',
            makeTaperedTube(grabPts, 0.0095 * S, 14, 8),
            matHardware
        ));
        seatSwivelOff.add(rearGrab);

        const plaqueFrame = makeMesh(
            'stool_pan_badge_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.010 * S, 0.003 * S, 2, 2.5)),
            matHardware
        );
        plaqueFrame.position.set(0, L.panH * 0.52, -L.rSeat * 1.032);
        seatSwivelOff.add(plaqueFrame);
        mountSurfaceDecal('stool_pan_badge_decal', plaqueFrame, matBadge, [0.062 * S, 0.020 * S], {
            face: '-z', surfaceOffset: 0.0035, conformToSurface: 'auto', parent: seatSwivelOff
        });
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('seat_point', seatSwivelOff, [0, L.panH + L.cushionH, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('footrest_anchor', animGroup, [0, L.footrestY + L.rRingTube * 1.25, L.rFootRing], [0, 0, 0], {
        accepts: ['character_foot_ik']
    });
    addAutoCollider(animGroup, { name: 'col_bar_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}