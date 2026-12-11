// Asset: urban_news_chopper | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'urban_news_chopper',
    name: 'Urban News Chopper',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'openable_doors', 'rotating_rotor', 'broadcast_gimbal'],
    sceneTags: ['helicopter', 'aircraft', 'news', 'urban', 'broadcast', 'aviation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_channel7', options: ['metro_channel7', 'skyline_amber', 'nightwatch_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.0, step: 0.4 },
        hasBroadcastRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Channel 7 Live',
            values: { colorway: 'metro_channel7', accentColor: '', rotorSpan: 5.2, hasBroadcastRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Traffic Scout',
            values: { colorway: 'skyline_amber', accentColor: '', rotorSpan: 4.4, hasBroadcastRig: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Broadcast Open',
            values: { colorway: 'metro_channel7', accentColor: '', rotorSpan: 6.0, hasBroadcastRig: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Nightwatch Patrol',
            values: { colorway: 'nightwatch_slate', accentColor: '#00E5FF', rotorSpan: 5.6, hasBroadcastRig: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Skyline Commuter',
            values: { colorway: 'skyline_amber', accentColor: '#FF9E2C', rotorSpan: 4.8, hasBroadcastRig: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rooftop_helipad_beacon', 'mobile_broadcast_van', 'news_camera_operator', 'city_skyline_relay_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_channel7', 'skyline_amber', 'nightwatch_slate'], 'metro_channel7');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpanOpt = clamp(options.rotorSpan, 4.4, 6.0, 5.2);
    const hasBroadcastRig = options.hasBroadcastRig !== undefined ? Boolean(options.hasBroadcastRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan: rotorSpanOpt, hasBroadcastRig, openAmount, nightMode, scale: S });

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
        metro_channel7: {
            body: '#EEF5FB',
            stripe: '#C93B4B',
            trim: '#262C36',
            metal: '#B8C4D0',
            blade: '#2E3440',
            tip: '#FFBE0B',
            light: '#00E5FF',
            channel: 'NEWS 7',
            tag: 'LIVE HD',
            reg: 'N707TV'
        },
        skyline_amber: {
            body: '#2F6FD6',
            stripe: '#FF9E2C',
            trim: '#1E2430',
            metal: '#C4CFD9',
            blade: '#252A34',
            tip: '#EEF5FB',
            light: '#FF9E2C',
            channel: 'SKY 24',
            tag: 'TRAFFIC',
            reg: 'N248SK'
        },
        nightwatch_slate: {
            body: '#323A46',
            stripe: '#00B4D8',
            trim: '#1A1E26',
            metal: '#8F9AA8',
            blade: '#1F242D',
            tip: '#FF3B6B',
            light: '#00E5FF',
            channel: 'NIGHT 9',
            tag: 'AIR CAM',
            reg: 'N909NW'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_channel7;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        rotorSpan: rotorSpanOpt * S,
        rRotor: rotorSpanOpt * 0.5 * S,
        skidHalfW: 0.78 * S,
        rSkid: 0.048 * S,
        skidY: 0.052 * S,
        skidFrontZ: 1.56 * S,
        skidRearZ: -1.16 * S,
        bellyY: 0.56 * S,
        cabinFloorY: 0.64 * S,
        beltlineY: 1.16 * S,
        cabinRoofY: 1.88 * S,
        cabinHalfW: 0.74 * S,
        noseZ: 2.02 * S,
        cabinFrontZ: 1.18 * S,
        cabinRearZ: -0.96 * S,
        doorFrontZ: 0.42 * S,
        doorRearZ: -0.44 * S,
        doorBotY: 0.70 * S,
        doorTopY: 1.72 * S,
        cowlTopY: 2.18 * S,
        mastZ: 0.08 * S,
        mastBaseY: 2.12 * S,
        mastTopY: 2.54 * S,
        rMast: 0.072 * S,
        rHub: 0.16 * S,
        boomStartZ: -0.88 * S,
        boomEndZ: -3.68 * S,
        boomStartY: 1.48 * S,
        boomEndY: 1.64 * S,
        tailFinZ: -3.62 * S,
        tailFinTopY: 2.46 * S,
        tailFinBotY: 1.14 * S,
        tailRotorX: 0.14 * S,
        tailRotorY: 1.68 * S,
        tailRotorZ: -3.64 * S,
        rTailRotor: 0.48 * S,
        gimbalY: 0.56 * S,
        gimbalZ: 2.06 * S,
        rGimbal: 0.17 * S
    });

    const matBody = makeMat('mat_chopper_body', 'primary_surface', {
        color: pal.body,
        roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24,
        metalness: 0.14,
        hdrClearcoat: 0.78,
        hdrClearcoatRoughness: 0.12,
        microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_chopper_stripe', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.28,
        metalness: 0.12,
        hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.74,
        metalness: 0.06,
        microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_chopper_rubber', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_chopper_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_chopper_dark_metal', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matRotorMain = makeMat('mat_chopper_rotor_main', 'secondary_trim', {
        color: pal.blade,
        roughness: 0.46,
        metalness: 0.20,
        microKind: 'carbon_weave',
        aoAxis: 'radial_y'
    });
    const matRotorTip = makeMat('mat_chopper_rotor_tip', 'cloth_accent', {
        color: pal.tip,
        roughness: 0.32,
        metalness: 0.10,
        aoAxis: 'radial_y'
    });
    const matRotorTail = makeMat('mat_chopper_rotor_tail', 'secondary_trim', {
        color: pal.blade,
        roughness: 0.46,
        metalness: 0.20,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.48,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLensGlass = makeMat('mat_chopper_lens', 'glass_clear', {
        color: '#20384C',
        roughness: 0.08,
        metalness: 0.42,
        hdrMetalness: 0.72
    });
    const matSearchlight = makeMat('mat_chopper_searchlight', 'emissive_core', {
        color: '#FFF6E5',
        roughness: 0.12,
        metalness: 0.05,
        emissive: '#FFF6E5',
        emissiveIntensity: nightMode ? 1.8 : 0.28,
        dayEmissive: '#FFF6E5',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF6E5',
        nightEmissiveIntensity: 1.8,
        nightUseAccent: false
    });
    const matNavRed = makeMat('mat_chopper_nav_red', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.32,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.6,
        nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_chopper_nav_green', 'emissive_core', {
        color: '#2EE66B',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#2EE66B',
        emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: '#2EE66B',
        dayEmissiveIntensity: 0.32,
        nightEmissive: '#2EE66B',
        nightEmissiveIntensity: 1.6,
        nightUseAccent: false
    });
    const matAccentGlow = makeMat('mat_chopper_accent_glow', 'emissive_core', {
        color: lightHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalSideLivery = makeCanvasDecal('decal_chopper_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.04, h * 0.72);
        ctx.lineTo(w * 0.96, h * 0.72);
        ctx.lineTo(w * 0.92, h * 0.88);
        ctx.lineTo(w * 0.08, h * 0.88);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#141922';
        ctx.fillRect(w * 0.08, h * 0.16, w * 0.56, h * 0.48);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.66, h * 0.16, w * 0.26, h * 0.48);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.channel, w * 0.36, h * 0.41, w * 0.50);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(pal.tag, w * 0.79, h * 0.41, w * 0.22);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText(pal.reg, w * 0.50, h * 0.80, w * 0.40);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08 });

    const decalTailBadge = makeCanvasDecal('decal_chopper_tail', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HD', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.08 });

    const decalAvionics = makeCanvasDecal('decal_chopper_avionics', (ctx, w, h) => {
        ctx.fillStyle = '#0D141C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3346';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = '#112536';
        ctx.fillRect(24, 24, 212, 208);
        ctx.fillRect(276, 24, 212, 208);

        ctx.fillStyle = '#1F6CA8';
        ctx.fillRect(36, 36, 188, 92);
        ctx.fillStyle = '#6E4726';
        ctx.fillRect(36, 128, 188, 92);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(46, 128);
        ctx.lineTo(214, 128);
        ctx.stroke();

        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(382, 128, 68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(382, 128);
        ctx.lineTo(426, 86);
        ctx.stroke();

        ctx.fillStyle = '#7CFFB2';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ALT 1250', 38, 62, 170);
        ctx.fillText('RPM 100%', 292, 62, 170);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.16,
        metalness: 0.05,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_channel7;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_chopper_body) matByName.mat_chopper_body.color.set(p.body);
        if (matByName.mat_chopper_stripe) matByName.mat_chopper_stripe.color.set(p.stripe);
        if (matByName.mat_chopper_trim) matByName.mat_chopper_trim.color.set(p.trim);
        if (matByName.mat_chopper_metal) matByName.mat_chopper_metal.color.set(p.metal);
        if (matByName.mat_chopper_rotor_main) matByName.mat_chopper_rotor_main.color.set(p.blade);
        if (matByName.mat_chopper_rotor_tail) matByName.mat_chopper_rotor_tail.color.set(p.blade);
        if (matByName.mat_chopper_rotor_tip) matByName.mat_chopper_rotor_tip.color.set(p.tip);
        if (matByName.mat_chopper_accent_glow) {
            matByName.mat_chopper_accent_glow.color.set(lx);
            setDayEmissive(matByName.mat_chopper_accent_glow, lx, 0.25);
            setNightEmissive(matByName.mat_chopper_accent_glow, lx, 1.45);
        }
    });

    // 1. Single-Root Kinematic Fuselage Pivot
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    // 2. Sculpted Helicopter Fuselage Shell (Loft along +Z)
    const makePodSection = (halfW, topY, botY, shoulderY, chinFlat = 0.65) => [
        [0, botY],
        [halfW * chinFlat, botY + (shoulderY - botY) * 0.14],
        [halfW, shoulderY],
        [halfW * 0.88, topY - (topY - shoulderY) * 0.22],
        [halfW * 0.42, topY],
        [0, topY + 0.015 * S],
        [-halfW * 0.42, topY],
        [-halfW * 0.88, topY - (topY - shoulderY) * 0.22],
        [-halfW, shoulderY],
        [-halfW * chinFlat, botY + (shoulderY - botY) * 0.14]
    ];

    const podPath = [
        [0, 0, -1.04 * S],
        [0, 0, -0.62 * S],
        [0, 0, 0.02 * S],
        [0, 0, 0.68 * S],
        [0, 0, 1.32 * S],
        [0, 0, 1.78 * S],
        [0, 0, L.noseZ]
    ];
    const podStations = [
        { t: 0.0, profile: makePodSection(0.42 * S, 1.72 * S, 0.98 * S, 1.38 * S, 0.55) },
        { t: 0.14, profile: makePodSection(0.68 * S, 1.88 * S, 0.62 * S, 1.18 * S, 0.72) },
        { t: 0.35, profile: makePodSection(L.cabinHalfW, L.cabinRoofY, L.bellyY, L.beltlineY, 0.78) },
        { t: 0.56, profile: makePodSection(L.cabinHalfW * 0.96, 1.82 * S, L.bellyY, 1.12 * S, 0.76) },
        { t: 0.77, profile: makePodSection(0.60 * S, 1.44 * S, 0.60 * S, 1.00 * S, 0.68) },
        { t: 0.92, profile: makePodSection(0.42 * S, 1.16 * S, 0.68 * S, 0.92 * S, 0.58) },
        { t: 1.0, profile: makePodSection(0.16 * S, 0.98 * S, 0.76 * S, 0.87 * S, 0.45) }
    ];
    const podGeo = bakeConvexEdgeHighlight(makeLoftSurface(podPath, podStations, {
        tubularSeg: 24,
        radialSeg: 18,
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    }));
    const fuselageBody = markNamedPart(makeMesh('fuselage_pod_shell', podGeo, matBody));
    fuselagePivot.add(fuselageBody);
    podGeo.dispose();

    // Belly skid keel plate & broadcast livery side stripe band
    const bellySkidPlate = makeMesh('fuselage_belly_keel', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.12 * S, 2.24 * S, 0.03 * S, 2, 2.4)), matTrim);
    bellySkidPlate.position.set(0, L.bellyY + 0.04 * S, 0.22 * S);
    fuselagePivot.add(bellySkidPlate);

    const noseStripe = makeMesh('fuselage_nose_stripe', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.11 * S, 0.64 * S, 0.025 * S, 2, 2.4)), matStripe);
    noseStripe.position.set(0, 0.88 * S, 1.56 * S);
    noseStripe.rotation.x = 0.22;
    fuselagePivot.add(noseStripe);

    // 3. Panoramic Bubble Windshield, Chin Windows & Cockpit Interior
    const windshieldGeo = makeLoftSurface(
        [[0, 0, 0.62 * S], [0, 0, 1.24 * S], [0, 0, 1.72 * S]],
        [
            { t: 0.0, profile: makePodSection(0.69 * S, 1.81 * S, 1.14 * S, 1.44 * S, 0.86) },
            { t: 0.55, profile: makePodSection(0.58 * S, 1.46 * S, 1.00 * S, 1.20 * S, 0.80) },
            { t: 1.0, profile: makePodSection(0.36 * S, 1.15 * S, 0.90 * S, 1.01 * S, 0.72) }
        ],
        { tubularSeg: 12, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const windshieldMesh = markNamedPart(makeMesh('cockpit_windshield_glass', windshieldGeo, matGlass, false));
    windshieldMesh.userData.aoOccluder = false;
    fuselagePivot.add(windshieldMesh);
    windshieldGeo.dispose();

    // Windshield center mullion & side A-pillars
    makeStrutBetween('cockpit_center_mullion', [0, 1.08 * S, 1.66 * S], [0, 1.78 * S, 0.72 * S], 0.022 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`cockpit_pillar_${side}`, [sgn * 0.44 * S, 1.02 * S, 1.56 * S], [sgn * 0.64 * S, 1.78 * S, 0.66 * S], 0.028 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });
        const chinWin = makeMesh(`chin_window_${side}`, makeRoundedBox(0.24 * S, 0.18 * S, 0.34 * S, 0.02 * S, 1, 2.5), matGlass, false);
        chinWin.position.set(sgn * 0.24 * S, 0.76 * S, 1.62 * S);
        chinWin.rotation.set(0.42, sgn * 0.22, 0);
        fuselagePivot.add(chinWin);
    }

    // Cockpit dashboard + 512px MFD + dual pilot seats + cyclic sticks (visible through panoramic glass)
    const dashConsole = makeMesh('cockpit_dashboard', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.26 * S, 0.38 * S, 0.024 * S, 2, 2.5)), matTrim);
    dashConsole.position.set(0, 1.04 * S, 1.24 * S);
    fuselagePivot.add(dashConsole);
    mountSurfaceDecal('cockpit_mfd_screen', dashConsole, decalAvionics, [0.58 * S, 0.19 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        conformToSurface: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const seatBase = makeMesh(`pilot_seat_base_${side}`, makeRoundedBox(0.36 * S, 0.14 * S, 0.38 * S, 0.022 * S, 1, 2.5), matTrim);
        seatBase.position.set(sgn * 0.28 * S, 0.84 * S, 0.78 * S);
        const seatBack = makeMesh(`pilot_seat_back_${side}`, makeRoundedBox(0.34 * S, 0.48 * S, 0.11 * S, 0.022 * S, 1, 2.5), matTrim);
        seatBack.position.set(sgn * 0.28 * S, 1.12 * S, 0.62 * S);
        seatBack.rotation.x = -0.14;
        const headrest = makeMesh(`pilot_headrest_${side}`, makeRoundedBox(0.20 * S, 0.15 * S, 0.09 * S, 0.024 * S, 1, 2.5), matStripe);
        headrest.position.set(sgn * 0.28 * S, 1.42 * S, 0.59 * S);
        fuselagePivot.add(seatBase, seatBack, headrest);
        makeStrutBetween(`cyclic_stick_${side}`, [sgn * 0.28 * S, 0.84 * S, 0.96 * S], [sgn * 0.24 * S, 1.12 * S, 1.06 * S], 0.014 * S, matDarkMetal, { parent: fuselagePivot });
    }

    // Rear broadcast operator workstation inside cabin
    const crewBench = makeMesh('cabin_crew_bench', makeRoundedBox(1.02 * S, 0.16 * S, 0.36 * S, 0.02 * S, 1, 2.5), matTrim);
    crewBench.position.set(0, 0.84 * S, -0.12 * S);
    const monitorRack = makeMesh('cabin_broadcast_rack', makeRoundedBox(0.52 * S, 0.36 * S, 0.22 * S, 0.018 * S, 1, 2.5), matDarkMetal);
    monitorRack.position.set(0, 1.18 * S, 0.36 * S);
    fuselagePivot.add(crewBench, monitorRack);

    // 4. Recessed Side Cabin Doorways & Articulated Sliding Crew Doors
    const doorLen = L.doorFrontZ - L.doorRearZ;
    const doorH = L.doorTopY - L.doorBotY;
    const doorMidZ = (L.doorFrontZ + L.doorRearZ) * 0.5;
    const doorMidY = (L.doorTopY + L.doorBotY) * 0.5;
    const slideTravel = openAmount * 0.58 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const upAxis = sgn > 0 ? '+x' : '-x';

        // Recessed cabin doorway aperture (prevents blind sealed door)
        const doorway = makeMesh(
            `cabin_doorway_recess_${side}`,
            makeRecessedPanel(0.16 * S, doorH, doorLen, 0.045 * S, 0.12 * S, 0.012 * S, { upAxis }),
            matTrim
        );
        doorway.position.set(sgn * (L.cabinHalfW - 0.06 * S), doorMidY, doorMidZ);
        fuselagePivot.add(doorway);

        // External upper & lower aluminum slide tracks
        makeStrutBetween(
            `door_track_top_${side}`,
            [sgn * (L.cabinHalfW + 0.02 * S), L.doorTopY + 0.03 * S, L.doorFrontZ],
            [sgn * (L.cabinHalfW + 0.02 * S), L.doorTopY + 0.03 * S, L.doorRearZ - 0.62 * S],
            0.016 * S,
            matMetal,
            { parent: fuselagePivot }
        );
        makeStrutBetween(
            `door_track_bot_${side}`,
            [sgn * (L.cabinHalfW + 0.02 * S), L.doorBotY - 0.03 * S, L.doorFrontZ],
            [sgn * (L.cabinHalfW + 0.02 * S), L.doorBotY - 0.03 * S, L.doorRearZ - 0.62 * S],
            0.016 * S,
            matMetal,
            { parent: fuselagePivot }
        );

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, fuselagePivot, [sgn * (L.cabinHalfW + 0.024 * S), doorMidY, doorMidZ], {
            role: 'sliding_door',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [-0.62 * S, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, {
            rot: [0, 0, 0],
            pos: [sgn * (openAmount > 0.01 ? 0.035 * S : 0), 0, -slideTravel]
        });

        const doorLower = makeMesh(`door_lower_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, doorH * 0.50, doorLen * 0.96, 0.016 * S, 2, 2.5)), matBody);
        doorLower.position.set(0, -doorH * 0.25, 0);
        const doorUpperFrame = makeMesh(
            `door_window_frame_${side}`,
            makeRecessedPanel(0.055 * S, doorH * 0.48, doorLen * 0.94, 0.052 * S, 0.032 * S, 0.010 * S, { upAxis }),
            matBody
        );
        doorUpperFrame.position.set(0, doorH * 0.24, 0);
        const doorGlass = makeMesh(`door_window_glass_${side}`, makeRoundedBox(0.022 * S, doorH * 0.36, doorLen * 0.78, 0.008 * S, 1, 2.5), matGlass, false);
        doorGlass.position.set(0, doorH * 0.24, 0);
        const doorHandle = makeMesh(`door_handle_${side}`, makeRoundedBox(0.026 * S, 0.042 * S, 0.14 * S, 0.008 * S, 1, 2.4), matDarkMetal);
        doorHandle.position.set(sgn * 0.034 * S, -0.06 * S, doorLen * 0.34);

        doorHost.add(doorLower, doorUpperFrame, doorGlass, doorHandle);

        mountSurfaceDecal(`door_livery_${side}`, doorLower, decalSideLivery, [doorLen * 0.86, doorH * 0.40], {
            face: upAxis,
            surfaceOffset: 0.005 * S,
            conformToSurface: false
        });
    }

    // 5. Dorsal Twin-Turbine Engine Cowling, Side Intakes & Exhausts
    const cowlPath = [
        [0, L.cabinRoofY - 0.06 * S, -1.24 * S],
        [0, L.cabinRoofY - 0.04 * S, -0.52 * S],
        [0, L.cabinRoofY - 0.02 * S, 0.18 * S],
        [0, L.cabinRoofY - 0.06 * S, 0.74 * S]
    ];
    const cowlStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.28 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.36 * S, scaleY: 0.44 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.34 * S, scaleY: 0.42 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.26 * S }
    ];
    const cowlGeo = bakeConvexEdgeHighlight(makeLoftSurface(cowlPath, cowlStations, {
        tubularSeg: 14,
        radialSeg: 12,
        normalHint: [0, 1, 0],
        binormalHint: [1, 0, 0],
        smoothCapNormals: true
    }));
    fuselagePivot.add(markNamedPart(makeMesh('turbine_engine_cowling', cowlGeo, matBody)));
    cowlGeo.dispose();

    const exhaustGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.095 * S, 0.04 * S],
        [0.082 * S, 0.28 * S],
        [0.066 * S, 0.28 * S],
        [0, 0.22 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const upAxis = sgn > 0 ? '+x' : '-x';
        const intake = makeMesh(
            `turbine_intake_${side}`,
            makeRecessedPanel(0.08 * S, 0.18 * S, 0.44 * S, 0.024 * S, 0.05 * S, 0.008 * S, { upAxis }),
            matTrim
        );
        intake.position.set(sgn * 0.40 * S, L.cabinRoofY + 0.12 * S, 0.04 * S);
        const exhaust = makeMesh(`turbine_exhaust_${side}`, exhaustGeo, matMetal);
        exhaust.position.set(sgn * 0.22 * S, L.cabinRoofY + 0.08 * S, -1.04 * S);
        exhaust.rotation.y = sgn * 0.18;
        fuselagePivot.add(intake, exhaust);
    }
    exhaustGeo.dispose();

    // Dorsal wire-strike cutter & GPS sat-dome
    const wireCutter = makeMesh('dorsal_wire_cutter', makeRoundedBox(0.024 * S, 0.16 * S, 0.22 * S, 0.006 * S, 1, 2.4), matDarkMetal);
    wireCutter.position.set(0, L.cabinRoofY + 0.06 * S, 0.78 * S);
    wireCutter.rotation.x = 0.42;
    const gpsDome = makeMesh('roof_gps_dome', makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.085 * S, 0.045 * S], [0.04 * S, 0.075 * S], [0, 0.08 * S]
    ], 12), matBody);
    gpsDome.position.set(0, L.cowlTopY - 0.02 * S, -0.78 * S);
    fuselagePivot.add(wireCutter, gpsDome);

    // 6. Main Rotor Mast & 4-Blade Articulated Main Rotor (`rotor_main_pivot`)
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMast * 1.65, 0],
        [L.rMast * 1.15, 0.14 * S],
        [L.rMast, 0.44 * S],
        [0, 0.44 * S]
    ], 12);
    const mastMesh = makeMesh('main_rotor_mast', mastGeo, matDarkMetal);
    mastMesh.position.set(0, L.mastBaseY, L.mastZ);
    fuselagePivot.add(mastMesh);
    mastGeo.dispose();

    const swashGeo = makeLatheProfile([
        [0, 0], [L.rHub * 0.92, 0], [L.rHub * 0.92, 0.055 * S], [L.rHub * 0.62, 0.075 * S], [0, 0.075 * S]
    ], 14);
    const swashplate = makeMesh('main_rotor_swashplate', swashGeo, matMetal);
    swashplate.position.set(0, L.mastTopY - 0.14 * S, L.mastZ);
    fuselagePivot.add(swashplate);
    swashGeo.dispose();

    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.mastTopY, L.mastZ], {
        role: 'main_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 145, spinAxis: 'y' }
    }));

    const hubCapGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rHub, -0.04 * S],
        [L.rHub * 1.04, 0.04 * S],
        [L.rHub * 0.72, 0.11 * S],
        [0, 0.13 * S]
    ], 16);
    rotorMainPivot.add(makeMesh('main_rotor_hub_cap', hubCapGeo, matDarkMetal));
    hubCapGeo.dispose();

    const bladeChord = 0.21 * S;
    const bladeThick = 0.032 * S;
    const bladeGeo = makeLoftSurface(
        [[L.rHub * 0.85, 0, 0], [L.rRotor * 0.35, 0, 0], [L.rRotor * 0.86, 0, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: bladeThick * 1.1, chord: bladeChord * 0.72 },
            { t: 0.35, profile: 'airfoil', thickness: bladeThick, chord: bladeChord },
            { t: 1.0, profile: 'airfoil', thickness: bladeThick * 0.85, chord: bladeChord * 0.94 }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const bladeTipGeo = makeLoftSurface(
        [[L.rRotor * 0.84, 0, 0], [L.rRotor, 0, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: bladeThick * 0.85, chord: bladeChord * 0.94 },
            { t: 1.0, profile: 'airfoil', thickness: bladeThick * 0.55, chord: bladeChord * 0.68 }
        ],
        { tubularSeg: 4, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const armGrp = makeGroup(`main_blade_arm_${i}`);
        armGrp.rotation.y = ang;
        const grip = makeMesh(`main_blade_grip_${i}`, makeRoundedBox(0.24 * S, 0.062 * S, 0.10 * S, 0.012 * S, 1, 2.4), matMetal);
        grip.position.set(L.rHub * 0.96, 0, 0);
        const blade = makeMesh(`main_rotor_blade_${i}`, bladeGeo, matRotorMain);
        const tip = makeMesh(`main_rotor_tip_${i}`, bladeTipGeo, matRotorTip);
        armGrp.add(grip, blade, tip);
        rotorMainPivot.add(armGrp);
    }
    bladeGeo.dispose();
    bladeTipGeo.dispose();

    // 7. Tapered Tail Boom, Horizontal Stabilizers, Swept Tail Fin & Tail Rotor
    const boomGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, L.boomStartY, L.boomStartZ],
            [0, 1.54 * S, -1.92 * S],
            [0, 1.60 * S, -2.92 * S],
            [0, L.boomEndY, L.boomEndZ]
        ],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.34 * S, scaleY: 0.36 * S },
            { t: 0.38, profile: 'circle', scaleX: 0.21 * S, scaleY: 0.24 * S },
            { t: 0.74, profile: 'circle', scaleX: 0.14 * S, scaleY: 0.17 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.10 * S, scaleY: 0.13 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    ));
    fuselagePivot.add(markNamedPart(makeMesh('tail_boom_shell', boomGeo, matBody)));
    boomGeo.dispose();

    // Tail boom broadcast stripe collar
    const boomCollar = makeMesh('tail_boom_stripe', makeRoundedBox(0.36 * S, 0.38 * S, 0.42 * S, 0.08 * S, 2, 2.2), matStripe);
    boomCollar.position.set(0, 1.56 * S, -2.18 * S);
    fuselagePivot.add(boomCollar);

    // Horizontal stabilizer wings + endplates
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stabGeo = makeLoftSurface(
            [[sgn * 0.10 * S, 1.58 * S, -2.76 * S], [sgn * 0.74 * S, 1.58 * S, -2.84 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.34 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S }
            ],
            { tubularSeg: 4, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        fuselagePivot.add(makeMesh(`tail_stabilizer_${side}`, stabGeo, matBody));
        stabGeo.dispose();

        const endplate = makeMesh(`tail_stab_endplate_${side}`, makeRoundedBox(0.028 * S, 0.26 * S, 0.28 * S, 0.008 * S, 1, 2.4), matStripe);
        endplate.position.set(sgn * 0.74 * S, 1.58 * S, -2.84 * S);
        fuselagePivot.add(endplate);
    }

    // Swept vertical tail fin + ventral bumper skid
    const finGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, L.tailFinBotY, -3.44 * S],
            [0, 1.66 * S, -3.56 * S],
            [0, L.tailFinTopY, -3.88 * S]
        ],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.072 * S, chord: 0.44 * S },
            { t: 0.42, profile: 'airfoil', thickness: 0.095 * S, chord: 0.62 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.058 * S, chord: 0.38 * S }
        ],
        { tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    ));
    const tailFinMesh = markNamedPart(makeMesh('vertical_tail_fin', finGeo, matBody));
    fuselagePivot.add(tailFinMesh);
    finGeo.dispose();

    // Tail fin circular channel badges (sized safely inside fin chord)
    for (const face of ['+x', '-x']) {
        mountSurfaceDecal(`tail_badge_${face === '+x' ? 'l' : 'r'}`, tailFinMesh, decalTailBadge, [0.24 * S, 0.24 * S], {
            face,
            shape: 'circle',
            surfaceOffset: 0.005 * S,
            offsetUV: [0, 0.22 * S],
            conformToSurface: 'auto'
        });
    }

    makeStrutBetween('tail_bumper_skid', [0, L.tailFinBotY + 0.04 * S, -3.42 * S], [0, L.tailFinBotY - 0.16 * S, -3.72 * S], 0.018 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });

    // Tail rotor gearbox & 4-blade anti-torque rotor (`rotor_tail_pivot`)
    const tailGearbox = makeMesh('tail_rotor_gearbox', makeRoundedBox(0.18 * S, 0.16 * S, 0.20 * S, 0.03 * S, 1, 2.4), matDarkMetal);
    tailGearbox.position.set(0.06 * S, L.tailRotorY, L.tailRotorZ);
    fuselagePivot.add(tailGearbox);

    const rotorTailPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [L.tailRotorX, L.tailRotorY, L.tailRotorZ], {
        role: 'tail_rotor',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'x' }
    }));

    const tailHubGeo = makeLatheProfile([
        [0, -0.04 * S], [0.068 * S, -0.04 * S], [0.068 * S, 0.045 * S], [0.032 * S, 0.075 * S], [0, 0.08 * S]
    ], 12);
    tailHubGeo.rotateZ(-Math.PI * 0.5);
    rotorTailPivot.add(makeMesh('tail_rotor_hub', tailHubGeo, matMetal));
    tailHubGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2;
        const tBladeGrp = makeGroup(`tail_blade_arm_${i}`);
        tBladeGrp.rotation.x = ang;
        const tBlade = makeMesh(`tail_rotor_blade_${i}`, makeRoundedBox(0.018 * S, L.rTailRotor * 0.88, 0.072 * S, 0.006 * S, 1, 2.4), matRotorTail);
        tBlade.position.set(0.02 * S, L.rTailRotor * 0.50, 0);
        const tTip = makeMesh(`tail_rotor_tip_${i}`, makeRoundedBox(0.019 * S, 0.08 * S, 0.072 * S, 0.005 * S, 1, 2.4), matRotorTip);
        tTip.position.set(0.02 * S, L.rTailRotor * 0.94, 0);
        tBladeGrp.add(tBlade, tTip);
        rotorTailPivot.add(tBladeGrp);
    }

    // 8. Tubular Landing Skids, Cross-Struts & Boarding Steps
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skidPts = [
            [sgn * L.skidHalfW, L.skidY, L.skidRearZ],
            [sgn * L.skidHalfW, L.skidY, 0.20 * S],
            [sgn * L.skidHalfW, L.skidY, 1.18 * S],
            [sgn * L.skidHalfW, L.skidY + 0.10 * S, 1.44 * S],
            [sgn * L.skidHalfW, L.skidY + 0.24 * S, L.skidFrontZ]
        ];
        const skidGeo = makeTaperedTube(skidPts, L.rSkid, 14, 10, { capEnds: true });
        fuselagePivot.add(markNamedPart(makeMesh(`landing_skid_${side}`, skidGeo, matMetal)));
        skidGeo.dispose();

        // Rubber wear shoes along bottom of skid
        for (const zShoe of [-0.72 * S, 0.18 * S, 0.92 * S]) {
            const shoe = makeMesh(`skid_shoe_${side}_${zShoe > 0 ? 'f' : 'r'}`, makeRoundedBox(L.rSkid * 2.2, 0.026 * S, 0.26 * S, 0.008 * S, 1, 2.4), matRubber);
            shoe.position.set(sgn * L.skidHalfW, L.skidY - L.rSkid * 0.72, zShoe);
            fuselagePivot.add(shoe);
        }

        // Front & rear swept landing struts
        makeStrutBetween(
            `skid_strut_front_${side}`,
            [sgn * L.skidHalfW, L.skidY + 0.02 * S, 0.76 * S],
            [sgn * 0.44 * S, L.bellyY + 0.06 * S, 0.68 * S],
            0.032 * S,
            matDarkMetal,
            { embed: 0.03 * S, parent: fuselagePivot }
        );
        makeStrutBetween(
            `skid_strut_rear_${side}`,
            [sgn * L.skidHalfW, L.skidY + 0.02 * S, -0.62 * S],
            [sgn * 0.44 * S, L.bellyY + 0.06 * S, -0.54 * S],
            0.032 * S,
            matDarkMetal,
            { embed: 0.03 * S, parent: fuselagePivot }
        );

        // Boarding step bar
        const stepBar = makeMesh(`boarding_step_${side}`, makeRoundedBox(0.14 * S, 0.028 * S, 0.72 * S, 0.008 * S, 1, 2.4), matTrim);
        stepBar.position.set(sgn * (L.skidHalfW - 0.10 * S), 0.32 * S, 0.06 * S);
        fuselagePivot.add(stepBar);
    }

    // 9. Broadcast ENG Package (Structural Knob: Nose 4K Gimbal + Asymmetric Microwave Pod + Nightsun Searchlight)
    if (hasBroadcastRig) {
        // Cantilevered chin gimbal truss mount
        makeStrutBetween('gimbal_mount_l', [0.16 * S, 0.72 * S, 1.72 * S], [0.06 * S, L.gimbalY + 0.06 * S, L.gimbalZ], 0.022 * S, matDarkMetal, { embed: 0.025 * S, parent: fuselagePivot });
        makeStrutBetween('gimbal_mount_r', [-0.16 * S, 0.72 * S, 1.72 * S], [-0.06 * S, L.gimbalY + 0.06 * S, L.gimbalZ], 0.022 * S, matDarkMetal, { embed: 0.025 * S, parent: fuselagePivot });

        const gimbalYawPivot = markNamedPart(mountPivotAtLocal('gimbal_yaw_pivot', fuselagePivot, [0, L.gimbalY + 0.04 * S, L.gimbalZ], {
            role: 'camera_turret_yaw',
            order: 'YXZ',
            axes: ['y'],
            limitsDeg: { y: [-170, 170] }
        }));
        const yoke = makeMesh('gimbal_yoke_collar', makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.024 * S, 1, 2.5), matDarkMetal);
        yoke.position.set(0, -0.04 * S, 0);
        gimbalYawPivot.add(yoke);

        const gimbalPitchPivot = markNamedPart(mountPivotAtLocal('gimbal_pitch_pivot', gimbalYawPivot, [0, -0.16 * S, 0], {
            role: 'camera_turret_pitch',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-15, 75] }
        }));
        const gimbalHost = makeOffsetGroup(gimbalPitchPivot, 'gimbal_pitch_offset', {
            rot: [0.22 + openAmount * 0.25, 0, 0],
            pos: [0, 0, 0]
        });

        const camBallGeo = makeLatheProfile([
            [0, -L.rGimbal],
            [L.rGimbal * 0.78, -L.rGimbal * 0.68],
            [L.rGimbal, 0],
            [L.rGimbal * 0.78, L.rGimbal * 0.68],
            [0, L.rGimbal]
        ], 16);
        const camBall = makeMesh('broadcast_gimbal_ball', camBallGeo, matTrim);
        camBallGeo.dispose();

        const lensBezelGeo = makeLatheProfile([
            [0, 0], [0.082 * S, 0], [0.088 * S, 0.04 * S], [0.074 * S, 0.11 * S], [0, 0.11 * S]
        ], 14);
        lensBezelGeo.rotateX(Math.PI * 0.5);
        const mainLensHousing = makeMesh('gimbal_main_lens_housing', lensBezelGeo, matMetal);
        mainLensHousing.position.set(0.03 * S, 0, L.rGimbal * 0.62);
        const mainLensGlass = makeMesh('gimbal_main_lens_glass', makeRoundedBox(0.11 * S, 0.11 * S, 0.02 * S, 0.045 * S, 1, 2.5), matLensGlass);
        mainLensGlass.position.set(0.03 * S, 0, L.rGimbal * 0.62 + 0.105 * S);
        const flirLens = makeMesh('gimbal_flir_lens', makeRoundedBox(0.068 * S, 0.068 * S, 0.05 * S, 0.024 * S, 1, 2.5), matLensGlass);
        flirLens.position.set(-0.075 * S, -0.02 * S, L.rGimbal * 0.78);
        const tallyLed = makeMesh('gimbal_tally_led', makeRoundedBox(0.032 * S, 0.032 * S, 0.02 * S, 0.008 * S, 1, 2.4), matNavRed, false);
        tallyLed.position.set(0, 0.095 * S, L.rGimbal * 0.88);
        gimbalHost.add(camBall, mainLensHousing, mainLensGlass, flirLens, tallyLed);
        lensBezelGeo.dispose();

        // Asymmetric Right-Side (-X) Live-Uplink Microwave Antenna Pod
        makeStrutBetween('microwave_pod_arm', [-0.56 * S, 0.74 * S, -0.68 * S], [-0.94 * S, 0.58 * S, -0.72 * S], 0.024 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });
        const radomeGeo = makeLatheProfile([
            [0, -0.26 * S],
            [0.088 * S, -0.20 * S],
            [0.096 * S, 0.08 * S],
            [0.072 * S, 0.18 * S],
            [0, 0.20 * S]
        ], 14);
        const radome = makeMesh('microwave_uplink_radome', radomeGeo, matBody);
        radome.position.set(-0.96 * S, 0.52 * S, -0.72 * S);
        const radomeBand = makeMesh('microwave_uplink_band', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.08 * S, 1, 2.4), matStripe);
        radomeBand.position.set(-0.96 * S, 0.56 * S, -0.72 * S);
        fuselagePivot.add(radome, radomeBand);
        radomeGeo.dispose();

        // Asymmetric Left-Side (+X) High-Intensity Nightsun Searchlight Pod
        makeStrutBetween('searchlight_arm', [0.58 * S, 0.74 * S, 0.72 * S], [0.92 * S, 0.58 * S, 0.82 * S], 0.024 * S, matDarkMetal, { embed: 0.02 * S, parent: fuselagePivot });
        const lampGeo = makeLatheProfile([
            [0, -0.18 * S],
            [0.085 * S, -0.14 * S],
            [0.115 * S, 0.14 * S],
            [0, 0.14 * S]
        ], 14);
        lampGeo.rotateX(Math.PI * 0.5);
        const lampHousing = makeMesh('nightsun_searchlight_housing', lampGeo, matDarkMetal);
        lampHousing.position.set(0.94 * S, 0.56 * S, 0.84 * S);
        lampHousing.rotation.x = 0.24;
        const lampLens = makeMesh('nightsun_searchlight_lens', makeRoundedBox(0.18 * S, 0.18 * S, 0.024 * S, 0.075 * S, 1, 2.5), matSearchlight, false);
        lampLens.position.set(0.94 * S, 0.525 * S, 0.98 * S);
        lampLens.rotation.x = 0.24;
        fuselagePivot.add(lampHousing, lampLens);
        lampGeo.dispose();
    }

    // 10. Aviation Navigation Lights, Strobe Beacons & Belly Antennas
    const navPort = makeMesh('nav_light_port', makeRoundedBox(0.055 * S, 0.055 * S, 0.085 * S, 0.018 * S, 1, 2.4), matNavRed, false);
    navPort.position.set(0.76 * S, 1.58 * S, -2.84 * S);
    const navStbd = makeMesh('nav_light_starboard', makeRoundedBox(0.055 * S, 0.055 * S, 0.085 * S, 0.018 * S, 1, 2.4), matNavGreen, false);
    navStbd.position.set(-0.76 * S, 1.58 * S, -2.84 * S);
    const tailStrobe = makeMesh('tail_fin_strobe', makeRoundedBox(0.068 * S, 0.095 * S, 0.082 * S, 0.024 * S, 1, 2.4), matNavRed, false);
    tailStrobe.position.set(0, L.tailFinTopY + 0.04 * S, -3.88 * S);
    const noseLandingLight = makeMesh('nose_landing_light', makeRoundedBox(0.18 * S, 0.075 * S, 0.045 * S, 0.018 * S, 1, 2.4), matAccentGlow, false);
    noseLandingLight.position.set(0, 0.78 * S, L.noseZ - 0.02 * S);
    fuselagePivot.add(navPort, navStbd, tailStrobe, noseLandingLight);

    makeStrutBetween('belly_vhf_antenna_1', [0.14 * S, L.bellyY + 0.02 * S, -0.58 * S], [0.14 * S, L.bellyY - 0.24 * S, -0.78 * S], 0.008 * S, matDarkMetal, { parent: fuselagePivot });
    makeStrutBetween('belly_vhf_antenna_2', [-0.14 * S, L.bellyY + 0.02 * S, -0.82 * S], [-0.14 * S, L.bellyY - 0.20 * S, -0.98 * S], 0.008 * S, matDarkMetal, { parent: fuselagePivot });

    // 11. Sockets & Analytical Colliders
    addSocket('driver_seat', fuselagePivot, [0.28 * S, 0.92 * S, 0.78 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', fuselagePivot, [0, 0.92 * S, -0.12 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx', fuselagePivot, [0, L.cabinRoofY + 0.08 * S, -1.26 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselageBody, { name: 'col_chopper_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_chopper_tail_boom',
        type: 'box',
        parentNode: fuselagePivot,
        center: [0, 1.62 * S, -2.42 * S],
        halfExtents: [0.42 * S, 0.48 * S, 1.48 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_chopper_skids',
        type: 'box',
        parentNode: fuselagePivot,
        center: [0, 0.30 * S, 0.18 * S],
        halfExtents: [L.skidHalfW + 0.06 * S, 0.30 * S, 1.42 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.rotorSpan.toFixed(4)),
            wheelRadius: Number((0.06 * S).toFixed(4))
        }
    });
}