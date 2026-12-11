// Asset: airport_private_jet | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | T-Tail Twin-Engine Executive Business Jet

export const meta = {
    id: 'airport_private_jet',
    name: 'Airport Private Jet',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'flyable_aircraft'],
    sceneTags: ['airport', 'aircraft', 'private_jet', 'business_jet', 'aviation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'executive_pearl', options: ['executive_pearl', 'midnight_charter', 'royal_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 7.6, min: 6.6, max: 8.8, step: 0.2 },
        hasWinglets: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Executive Pearl',
            values: { colorway: 'executive_pearl', accentColor: '', wingSpan: 7.6, hasWinglets: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Light Jet',
            values: { colorway: 'midnight_charter', accentColor: '', wingSpan: 6.6, hasWinglets: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Charter Boarding',
            values: { colorway: 'royal_gold', accentColor: '', wingSpan: 8.8, hasWinglets: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Apron Ready',
            values: { colorway: 'midnight_charter', accentColor: '#00E5FF', wingSpan: 7.4, hasWinglets: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Classic Wingtip Boarding',
            values: { colorway: 'royal_gold', accentColor: '#FF9E2C', wingSpan: 8.0, hasWinglets: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_tow_tractor', 'airport_boarding_stairs', 'airport_control_tower', 'airport_fuel_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['executive_pearl', 'midnight_charter', 'royal_gold'], 'executive_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanRaw = clamp(options.wingSpan, 6.6, 8.8, 7.6);
    const hasWinglets = options.hasWinglets !== undefined ? Boolean(options.hasWinglets) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanRaw, hasWinglets, openAmount, nightMode, scale: S });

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
        executive_pearl: {
            body: '#F2F6FA',
            stripe: '#1E4E8C',
            accent: '#D4A24C',
            trim: '#2A303A',
            belly: '#D8E0E8',
            interior: '#8C6239',
            light: '#FFF2D6',
            reg: 'N800OP'
        },
        midnight_charter: {
            body: '#252B36',
            stripe: '#38B6FF',
            accent: '#00E5FF',
            trim: '#181C24',
            belly: '#1E232C',
            interior: '#4A3F35',
            light: '#00E5FF',
            reg: 'G770MC'
        },
        royal_gold: {
            body: '#F8F4EC',
            stripe: '#8B1E3F',
            accent: '#D4A24C',
            trim: '#2B2724',
            belly: '#E3DDD0',
            interior: '#7A4F2B',
            light: '#FFBE55',
            reg: 'VP900RG'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.executive_pearl;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const halfSpan = (wingSpanRaw * 0.5) * S;
    const L = strictLayout({
        S,
        fuseLen: 8.20 * S,
        halfLen: 4.10 * S,
        rFuse: 0.62 * S,
        fuseCenterY: 1.34 * S,
        bellyY: 0.72 * S,
        crownY: 1.96 * S,
        wingSpan: wingSpanRaw * S,
        halfSpan,
        wingRootY: 0.92 * S,
        wingRootZ: 0.16 * S,
        wingTipY: 1.24 * S,
        wingTipZ: -1.14 * S,
        rEngine: 0.31 * S,
        engineX: 1.05 * S,
        engineY: 1.50 * S,
        engineZ: -1.78 * S,
        tailBaseZ: -2.42 * S,
        tailTopY: 3.36 * S,
        tailTopZ: -3.56 * S,
        hStabHalfSpan: 1.48 * S,
        rWheelMain: 0.22 * S,
        rWheelNose: 0.17 * S,
        tireWMain: 0.15 * S,
        tireWNose: 0.11 * S,
        noseGearZ: 2.52 * S,
        mainGearZ: -0.26 * S,
        mainGearX: 1.12 * S,
        doorZ: 1.56 * S,
        doorBotY: 0.96 * S,
        doorH: 0.76 * S,
        doorW: 0.56 * S,
        hasWinglets
    });

    const matBody = makeMat('mat_jet_body', 'primary_surface', {
        color: pal.body,
        roughness: roleProfile.roughnessLadder?.armorOrPaint ?? 0.22,
        metalness: 0.14,
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.12
    });
    const matBelly = makeMat('mat_jet_belly', 'secondary_trim', {
        color: pal.belly,
        roughness: 0.34,
        metalness: 0.22,
        microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_jet_stripe', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.28,
        metalness: 0.26,
        hdrClearcoat: 0.65
    });
    const matAccent = makeMat('mat_jet_accent', 'metal_hardware', {
        color: accentHex,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.76,
        metalness: 0.08,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_jet_metal', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_jet_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matInterior = makeMat('mat_jet_interior', 'wood_natural', {
        color: pal.interior,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matTire = makeMat('mat_jet_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jet_rim', 'metal_hardware', {
        color: '#C8D2DC',
        roughness: 0.24,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_jet_rotor', 'metal_hardware', {
        color: '#6C7480',
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_jet_caliper', 'primary_surface', {
        color: '#C93B4B',
        roughness: 0.28,
        metalness: 0.20,
        aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#2A4E6E',
        roughness: 0.08,
        metalness: 0.22,
        transparent: true,
        opacity: 0.62,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLandingLight = makeMat('mat_jet_landing_light', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matNavRed = makeMat('mat_jet_nav_red', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_jet_nav_green', 'emissive_core', {
        color: '#22E568',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#22E568',
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#22E568',
        dayEmissiveIntensity: 0.30,
        nightEmissive: '#22E568',
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_jet_cabin_glow', 'emissive_core', {
        color: '#FFE3B0',
        roughness: 0.22,
        metalness: 0.02,
        emissive: '#FFBE6B',
        emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: '#FFBE6B',
        dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFBE6B',
        nightEmissiveIntensity: 1.15,
        nightUseAccent: false
    });

    const tailDecalMat = makeCanvasDecal('mat_jet_tail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.82);
        ctx.lineTo(w * 0.82, h * 0.14);
        ctx.lineTo(w * 0.94, h * 0.14);
        ctx.lineTo(w * 0.26, h * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.82);
        ctx.lineTo(w * 0.94, h * 0.24);
        ctx.lineTo(w * 0.94, h * 0.35);
        ctx.lineTo(w * 0.42, h * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.body === '#252B36' ? '#EEF5FB' : '#1E242E';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.reg, w * 0.44, h * 0.34, w * 0.62);
    }, { width: 512, height: 256, roughness: 0.26, metalness: 0.15, transparent: true });

    const crestDecalMat = makeCanvasDecal('mat_jet_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(24, h * 0.56);
        ctx.lineTo(w - 24, h * 0.56);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, h * 0.66, w - 48, 22);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXEC JET', 32, h * 0.32, w - 64);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.22, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.executive_pearl;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_jet_body) matByName.mat_jet_body.color.set(p.body);
        if (matByName.mat_jet_belly) matByName.mat_jet_belly.color.set(p.belly);
        if (matByName.mat_jet_stripe) matByName.mat_jet_stripe.color.set(p.stripe);
        if (matByName.mat_jet_accent) matByName.mat_jet_accent.color.set(ax);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_interior) matByName.mat_jet_interior.color.set(p.interior);
        if (matByName.mat_jet_landing_light) {
            matByName.mat_jet_landing_light.color.set(lx);
            setDayEmissive(matByName.mat_jet_landing_light, lx, 0.32);
            setNightEmissive(matByName.mat_jet_landing_light, lx, 1.65);
        }
    });

    // ---- 1. Single-Root Kinematic Hierarchy ----
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-25, 25] }
    }));

    // ---- 2. Sculpted Pressurized Fuselage Loft ----
    const fusePts = [
        [0, L.fuseCenterY + 0.16 * S, -L.halfLen],
        [0, L.fuseCenterY + 0.12 * S, -3.42 * S],
        [0, L.fuseCenterY + 0.04 * S, -2.30 * S],
        [0, L.fuseCenterY, -1.25 * S],
        [0, L.fuseCenterY, 1.48 * S],
        [0, L.fuseCenterY - 0.04 * S, 2.24 * S],
        [0, L.fuseCenterY - 0.14 * S, 3.04 * S],
        [0, L.fuseCenterY - 0.24 * S, 3.74 * S],
        [0, L.fuseCenterY - 0.28 * S, L.halfLen]
    ];
    const fuseStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.09 * S, scaleY: 0.09 * S },
        { t: 0.08, profile: 'circle', scaleX: 0.24 * S, scaleY: 0.26 * S },
        { t: 0.22, profile: 'circle', scaleX: 0.50 * S, scaleY: 0.53 * S },
        { t: 0.35, profile: 'circle', scaleX: L.rFuse, scaleY: L.rFuse * 1.03 },
        { t: 0.68, profile: 'circle', scaleX: L.rFuse, scaleY: L.rFuse * 1.03 },
        { t: 0.77, profile: 'circle', scaleX: 0.54 * S, scaleY: 0.54 * S },
        { t: 0.87, profile: 'circle', scaleX: 0.36 * S, scaleY: 0.34 * S },
        { t: 0.96, profile: 'circle', scaleX: 0.15 * S, scaleY: 0.14 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.014 * S, scaleY: 0.014 * S }
    ];
    const fuseGeo = makeLoftSurface(fusePts, fuseStations, {
        tubularSeg: lodSeg(34, 18),
        radialSeg: lodSeg(20, 12),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_body', fuseGeo, matBody));
    fuseGeo.dispose();
    fuselagePivot.add(fuselageMesh);

    // Nose dielectric radome ring & APU exhaust tailpipe
    const radomeRingGeo = makeLatheProfile([
        [0.001, 0], [0.22 * S, 0.01 * S], [0.28 * S, 0.22 * S], [0.24 * S, 0.22 * S], [0.001, 0.22 * S]
    ], lodSeg(16, 10));
    radomeRingGeo.rotateX(Math.PI * 0.5);
    const radomeCap = makeMesh('nose_radome_cap', radomeRingGeo, matBelly);
    radomeCap.position.set(0, L.fuseCenterY - 0.26 * S, L.halfLen - 0.44 * S);
    radomeRingGeo.dispose();
    fuselagePivot.add(radomeCap);

    const apuGeo = makeLatheProfile([
        [0.001, 0], [0.07 * S, 0], [0.105 * S, 0.04 * S], [0.092 * S, 0.26 * S], [0.068 * S, 0.26 * S], [0.001, 0.20 * S]
    ], lodSeg(12, 8));
    apuGeo.rotateX(-Math.PI * 0.5);
    const apuNozzle = makeMesh('apu_tail_exhaust', apuGeo, matMetal);
    apuNozzle.position.set(0, L.fuseCenterY + 0.16 * S, -L.halfLen + 0.04 * S);
    apuGeo.dispose();
    fuselagePivot.add(apuNozzle);

    // Ventral wing-to-body belly fairing
    const bellyFairingGeo = makeLoftSurface([
        [0, L.bellyY + 0.16 * S, -1.28 * S],
        [0, L.bellyY + 0.14 * S, -0.40 * S],
        [0, L.bellyY + 0.14 * S, 0.58 * S],
        [0, L.bellyY + 0.18 * S, 1.32 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.34 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.26 * S, scaleY: 0.68 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.64 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.32 * S }
    ], {
        tubularSeg: lodSeg(16, 10),
        radialSeg: lodSeg(12, 8),
        normalHint: [0, -1, 0],
        binormalHint: [1, 0, 0]
    });
    const bellyFairing = makeMesh('wingbox_belly_fairing', bellyFairingGeo, matBelly);
    bellyFairingGeo.dispose();
    fuselagePivot.add(bellyFairing);

    // Sculpted metallic cheatline ribbon stripes on both flanks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripePts = [
            [sgn * 0.44 * S, L.fuseCenterY + 0.04 * S, -2.40 * S],
            [sgn * (L.rFuse + 0.008 * S), L.fuseCenterY - 0.02 * S, -1.15 * S],
            [sgn * (L.rFuse + 0.008 * S), L.fuseCenterY - 0.04 * S, 1.48 * S],
            [sgn * 0.48 * S, L.fuseCenterY - 0.10 * S, 2.48 * S],
            [sgn * 0.28 * S, L.fuseCenterY - 0.20 * S, 3.36 * S]
        ];
        const stripeGeo = makeLoftSurface(stripePts, [
            { t: 0.0, profile: 'rect', scaleX: 0.016 * S, scaleY: 0.10 * S },
            { t: 0.3, profile: 'rect', scaleX: 0.016 * S, scaleY: 0.13 * S },
            { t: 0.75, profile: 'rect', scaleX: 0.016 * S, scaleY: 0.11 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.014 * S, scaleY: 0.05 * S }
        ], { tubularSeg: lodSeg(18, 10), radialSeg: 4, normalHint: [sgn, 0, 0], binormalHint: [0, 1, 0] });
        fuselagePivot.add(makeMesh(`fuselage_cheatline_${tag}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    // ---- 3. Wrap-Around Multi-Pane Cockpit Windshield & Flight Deck ----
    const cockpitCrown = makeMesh(
        'cockpit_brow_fairing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.22 * S, 0.76 * S, 0.07 * S, 2, 2.4)),
        matBody
    );
    cockpitCrown.position.set(0, L.fuseCenterY + 0.43 * S, 2.26 * S);
    cockpitCrown.rotation.x = 0.26;
    fuselagePivot.add(cockpitCrown);

    const glareShield = makeMesh(
        'cockpit_glare_shield',
        makeRoundedBox(0.70 * S, 0.10 * S, 0.42 * S, 0.02 * S, 1, 2.5),
        matTrim
    );
    glareShield.position.set(0, L.fuseCenterY + 0.18 * S, 2.52 * S);
    fuselagePivot.add(glareShield);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Front main angled windshield panes
        const frontPaneFrame = makeMesh(
            `windshield_frame_${tag}`,
            makeRecessedPanel(0.38 * S, 0.30 * S, 0.06 * S, 0.024 * S, 0.028 * S, 0.008 * S),
            matTrim
        );
        frontPaneFrame.position.set(sgn * 0.20 * S, L.fuseCenterY + 0.24 * S, 2.74 * S);
        frontPaneFrame.rotation.set(-0.52, sgn * 0.36, -sgn * 0.16);
        fuselagePivot.add(frontPaneFrame);

        const frontPaneGlass = makeMesh(
            `windshield_glass_${tag}`,
            makeRoundedBox(0.33 * S, 0.24 * S, 0.024 * S, 0.008 * S, 1, 2.6),
            matGlass,
            false
        );
        frontPaneGlass.position.set(sgn * 0.205 * S, L.fuseCenterY + 0.245 * S, 2.762 * S);
        frontPaneGlass.rotation.set(-0.52, sgn * 0.36, -sgn * 0.16);
        fuselagePivot.add(frontPaneGlass);

        // Side flight-deck quarter windows
        const sidePane = makeMesh(
            `cockpit_side_glass_${tag}`,
            makeRoundedBox(0.03 * S, 0.22 * S, 0.36 * S, 0.01 * S, 1, 2.6),
            matGlass,
            false
        );
        sidePane.position.set(sgn * 0.47 * S, L.fuseCenterY + 0.22 * S, 2.38 * S);
        sidePane.rotation.set(0.04, sgn * 0.24, -sgn * 0.26);
        fuselagePivot.add(sidePane);
    }

    // Center windshield mullion pillar
    const centerMullion = makeMesh(
        'windshield_center_pillar',
        makeRoundedBox(0.045 * S, 0.32 * S, 0.07 * S, 0.01 * S, 1, 2.5),
        matTrim
    );
    centerMullion.position.set(0, L.fuseCenterY + 0.25 * S, 2.81 * S);
    centerMullion.rotation.x = -0.54;
    fuselagePivot.add(centerMullion);

    // ---- 4. Signature Oval Cabin Porthole Windows (5 per side) ----
    const windowZList = [0.96, 0.36, -0.24, -0.84, -1.44];
    const winBezelGeo = makeLatheProfile([
        [0.095 * S, 0], [0.122 * S, 0.006 * S], [0.122 * S, 0.034 * S], [0.092 * S, 0.034 * S]
    ], lodSeg(14, 10), [1.28, 1.0, 0.88]);
    const winGlassGeo = makeLatheProfile([
        [0.001, 0.008 * S], [0.094 * S, 0.008 * S], [0.094 * S, 0.026 * S], [0.001, 0.026 * S]
    ], lodSeg(14, 10), [1.26, 1.0, 0.86]);
    const winGlowGeo = makeLatheProfile([
        [0.001, 0.002 * S], [0.082 * S, 0.002 * S], [0.082 * S, 0.010 * S], [0.001, 0.010 * S]
    ], lodSeg(12, 8), [1.20, 1.0, 0.82]);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, wz] of windowZList.entries()) {
            const bezel = makeMesh(`cabin_win_bezel_${tag}_${idx + 1}`, winBezelGeo, matMetal);
            bezel.rotation.z = -sgn * Math.PI * 0.5;
            bezel.position.set(sgn * (L.rFuse - 0.012 * S), L.fuseCenterY + 0.14 * S, wz * S);
            const glass = makeMesh(`cabin_win_glass_${tag}_${idx + 1}`, winGlassGeo, matGlass, false);
            glass.rotation.z = -sgn * Math.PI * 0.5;
            glass.position.set(sgn * (L.rFuse - 0.008 * S), L.fuseCenterY + 0.14 * S, wz * S);
            const glow = makeMesh(`cabin_win_glow_${tag}_${idx + 1}`, winGlowGeo, matCabinGlow, false);
            glow.rotation.z = -sgn * Math.PI * 0.5;
            glow.position.set(sgn * (L.rFuse - 0.024 * S), L.fuseCenterY + 0.14 * S, wz * S);
            fuselagePivot.add(bezel, glass, glow);
        }
    }
    winBezelGeo.dispose();
    winGlassGeo.dispose();
    winGlowGeo.dispose();

    // ---- 5. Port-Side (+X) Recessed Vestibule & Articulated Airstair Door (Hero Asymmetry) ----
    const vestibule = makeMesh(
        'cabin_door_vestibule',
        makeRecessedPanel(0.24 * S, L.doorH, L.doorW, 0.036 * S, 0.18 * S, 0.012 * S, { upAxis: '+x' }),
        matInterior
    );
    vestibule.position.set(L.rFuse - 0.10 * S, L.doorBotY + L.doorH * 0.5, L.doorZ);
    fuselagePivot.add(vestibule);

    const thresholdLight = makeMesh(
        'cabin_threshold_strip',
        makeRoundedBox(0.03 * S, 0.026 * S, L.doorW * 0.78, 0.006 * S, 1, 2.5),
        matCabinGlow,
        false
    );
    thresholdLight.position.set(L.rFuse - 0.06 * S, L.doorBotY + 0.024 * S, L.doorZ);
    fuselagePivot.add(thresholdLight);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', fuselagePivot, [L.rFuse + 0.008 * S, L.doorBotY, L.doorZ], {
        role: 'airstair_door',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-110, 0] },
        defaultOpenRatio: 0
    }));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, -openAmount * 1.84] });

    const doorPanel = makeMesh(
        'airstair_door_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.doorH, L.doorW, 0.022 * S, 2, 2.4)),
        matBody
    );
    doorPanel.position.set(0.012 * S, L.doorH * 0.5, 0);
    doorLOffset.add(doorPanel);

    const doorTrimOuter = makeMesh(
        'airstair_door_handle',
        makeRoundedBox(0.024 * S, 0.055 * S, 0.13 * S, 0.008 * S, 1, 2.5),
        matChrome
    );
    doorTrimOuter.position.set(0.048 * S, L.doorH * 0.56, 0.14 * S);
    doorLOffset.add(doorTrimOuter);

    // Built-in interior airstair treads & folding chrome handrails
    for (let i = 0; i < 4; i++) {
        const treadY = (0.14 + i * 0.165) * S;
        const tread = makeMesh(
            `airstair_tread_${i + 1}`,
            makeRoundedBox(0.08 * S, 0.026 * S, L.doorW * 0.78, 0.006 * S, 1, 2.5),
            matMetal
        );
        tread.position.set(-0.042 * S, treadY, 0);
        doorLOffset.add(tread);
    }
    for (const zSgn of [-1, 1]) {
        makeStrutBetween(
            `airstair_rail_${zSgn > 0 ? 'f' : 'r'}`,
            [-0.14 * S, 0.10 * S, zSgn * L.doorW * 0.40],
            [-0.14 * S, L.doorH * 0.90, zSgn * L.doorW * 0.40],
            0.014 * S,
            matChrome,
            { parent: doorLOffset }
        );
    }

    // Starboard (-X) emergency service panel & refueling port
    const servicePort = makeMesh(
        'starboard_refuel_panel',
        makeRecessedPanel(0.06 * S, 0.24 * S, 0.30 * S, 0.02 * S, 0.026 * S, 0.006 * S, { upAxis: '-x' }),
        matBelly
    );
    servicePort.position.set(-L.rFuse + 0.01 * S, L.fuseCenterY - 0.16 * S, 1.38 * S);
    fuselagePivot.add(servicePort);

    // ---- 6. Swept Cantilever Main Wings, Flap Fairings, Ailerons & Optional Blended Winglets ----
    const flapFairingGeo = makeLatheProfile([
        [0.001, -0.34 * S], [0.036 * S, -0.22 * S], [0.056 * S, 0.04 * S], [0.048 * S, 0.22 * S], [0.001, 0.32 * S]
    ], lodSeg(10, 8));
    flapFairingGeo.rotateX(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPts = [
            [sgn * 0.36 * S, L.wingRootY, L.wingRootZ],
            [sgn * (L.halfSpan * 0.46), L.wingRootY + 0.14 * S, L.wingRootZ - 0.56 * S],
            [sgn * L.halfSpan, L.wingTipY, L.wingTipZ]
        ];
        const wingStations = [
            { t: 0.00, profile: 'airfoil', thickness: 0.22 * S, chord: 1.66 * S },
            { t: 0.46, profile: 'airfoil', thickness: 0.15 * S, chord: 1.08 * S },
            { t: 1.00, profile: 'airfoil', thickness: 0.08 * S, chord: 0.54 * S }
        ];
        const wingGeo = makeLoftSurface(wingPts, wingStations, {
            tubularSeg: lodSeg(18, 10),
            radialSeg: lodSeg(14, 10),
            normalHint: [0, 1, 0],
            binormalHint: [0, 0, 1],
            mirrorSide: side
        });
        fuselagePivot.add(markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody)));
        wingGeo.dispose();

        // Chrome anti-ice leading edge cuff
        makeStrutBetween(
            `wing_deice_edge_${side}`,
            [sgn * 0.62 * S, L.wingRootY + 0.02 * S, L.wingRootZ + 0.72 * S],
            [sgn * (L.halfSpan - 0.10 * S), L.wingTipY, L.wingTipZ + 0.25 * S],
            [0.038 * S, 0.020 * S],
            matChrome,
            { parent: fuselagePivot, embed: 0.02 * S }
        );

        // Under-wing flap track canoe fairings (2 per wing)
        for (const [fIdx, frac] of [0.34, 0.62].entries()) {
            const fx = sgn * (0.40 * S + frac * (L.halfSpan - 0.40 * S));
            const fy = L.wingRootY + frac * (L.wingTipY - L.wingRootY) - 0.075 * S;
            const fz = L.wingRootZ + frac * (L.wingTipZ - L.wingRootZ) - 0.26 * S;
            const fairing = makeMesh(`flap_fairing_${side}_${fIdx + 1}`, flapFairingGeo, matBelly);
            fairing.position.set(fx, fy, fz);
            fuselagePivot.add(fairing);
        }

        // Articulated outer aileron
        const ailX = sgn * (L.halfSpan * 0.74);
        const ailY = L.wingRootY + 0.74 * (L.wingTipY - L.wingRootY);
        const ailZ = L.wingRootZ + 0.74 * (L.wingTipZ - L.wingRootZ) - 0.34 * S;
        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot, [ailX, ailY, ailZ], {
            role: 'flight_surface',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-25, 25] }
        }));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, -sgn * 0.32, sgn * 0.08] });
        const ailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfSpan * 0.34, 0.042 * S, 0.16 * S, 0.012 * S, 1, 2.5));
        const ailMesh = makeMesh(`aileron_blade_${side}`, ailGeo, matBelly);
        ailMesh.position.set(0, 0, -0.08 * S);
        ailGeo.dispose();
        ailOffset.add(ailMesh);

        // Wing root landing light pod
        const llPod = makeMesh(
            `wing_landing_light_${side}`,
            makeRoundedBox(0.18 * S, 0.085 * S, 0.07 * S, 0.016 * S, 1, 2.6),
            matLandingLight,
            false
        );
        llPod.position.set(sgn * 0.78 * S, L.wingRootY + 0.01 * S, L.wingRootZ + 0.76 * S);
        llPod.rotation.y = -sgn * 0.26;
        fuselagePivot.add(llPod);

        // Blended sharklet winglet (structure knob) or classic raked wingtip + nav light
        const navMat = side === 'l' ? matNavRed : matNavGreen;
        if (hasWinglets) {
            const wlPts = [
                [sgn * (L.halfSpan - 0.06 * S), L.wingTipY, L.wingTipZ],
                [sgn * (L.halfSpan + 0.12 * S), L.wingTipY + 0.14 * S, L.wingTipZ - 0.12 * S],
                [sgn * (L.halfSpan + 0.24 * S), L.wingTipY + 0.74 * S, L.wingTipZ - 0.42 * S]
            ];
            const wlGeo = makeLoftSurface(wlPts, [
                { t: 0.0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.52 * S },
                { t: 0.3, profile: 'airfoil', thickness: 0.062 * S, chord: 0.44 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.036 * S, chord: 0.24 * S }
            ], {
                tubularSeg: lodSeg(12, 8),
                radialSeg: lodSeg(10, 8),
                normalHint: [-sgn, 0.25, 0],
                binormalHint: [0, 0, 1]
            });
            fuselagePivot.add(markNamedPart(makeMesh(`blended_winglet_${side}`, wlGeo, matStripe)));
            wlGeo.dispose();

            const navLens = makeMesh(
                `wingtip_nav_light_${side}`,
                makeRoundedBox(0.045 * S, 0.055 * S, 0.11 * S, 0.014 * S, 1, 2.6),
                navMat,
                false
            );
            navLens.position.set(sgn * (L.halfSpan + 0.14 * S), L.wingTipY + 0.16 * S, L.wingTipZ + 0.12 * S);
            fuselagePivot.add(navLens);
        } else {
            const tipCap = makeMesh(
                `classic_wingtip_${side}`,
                makeRoundedBox(0.16 * S, 0.072 * S, 0.46 * S, 0.024 * S, 2, 2.4),
                matStripe
            );
            tipCap.position.set(sgn * (L.halfSpan + 0.03 * S), L.wingTipY, L.wingTipZ - 0.02 * S);
            fuselagePivot.add(tipCap);

            const navLens = makeMesh(
                `wingtip_nav_light_${side}`,
                makeRoundedBox(0.045 * S, 0.052 * S, 0.10 * S, 0.014 * S, 1, 2.6),
                navMat,
                false
            );
            navLens.position.set(sgn * (L.halfSpan + 0.10 * S), L.wingTipY, L.wingTipZ + 0.16 * S);
            fuselagePivot.add(navLens);
        }
    }
    flapFairingGeo.dispose();

    // ---- 7. Aft Fuselage-Mounted Twin Turbofan Engines & Rotating Fans ----
    const nacelleOuterGeo = makeLatheProfile([
        [0.19 * S, -0.68 * S],
        [0.24 * S, -0.64 * S],
        [L.rEngine, -0.22 * S],
        [L.rEngine * 1.02, 0.36 * S],
        [L.rEngine * 0.94, 0.64 * S],
        [L.rEngine * 0.80, 0.66 * S],
        [L.rEngine * 0.78, 0.44 * S],
        [0.19 * S, -0.68 * S]
    ], lodSeg(18, 12));
    nacelleOuterGeo.rotateX(Math.PI * 0.5);

    const intakeLipGeo = makeLatheProfile([
        [L.rEngine * 0.79, 0.54 * S],
        [L.rEngine * 0.95, 0.56 * S],
        [L.rEngine * 0.96, 0.67 * S],
        [L.rEngine * 0.80, 0.68 * S],
        [L.rEngine * 0.79, 0.54 * S]
    ], lodSeg(18, 12));
    intakeLipGeo.rotateX(Math.PI * 0.5);

    const nozzleGeo = makeLatheProfile([
        [0.001, -0.96 * S],
        [0.11 * S, -0.84 * S],
        [0.19 * S, -0.66 * S],
        [0.18 * S, -0.50 * S],
        [0.001, -0.50 * S]
    ], lodSeg(14, 10));
    nozzleGeo.rotateX(Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([
        [0.001, 0.38 * S],
        [0.075 * S, 0.52 * S],
        [0.001, 0.62 * S]
    ], lodSeg(12, 8));
    spinnerGeo.rotateX(Math.PI * 0.5);

    const fanBladeGeo = makeRoundedBox(0.022 * S, L.rEngine * 0.74, 0.068 * S, 0.006 * S, 1, 2.4);

    for (const [eIdx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? 1 : -1;
        const engGroup = makeGroup(`turbofan_pod_${side}`);
        engGroup.position.set(sgn * L.engineX, L.engineY, L.engineZ);
        fuselagePivot.add(engGroup);

        engGroup.add(markNamedPart(makeMesh(`engine_nacelle_${side}`, nacelleOuterGeo, matBody)));
        engGroup.add(makeMesh(`engine_intake_lip_${side}`, intakeLipGeo, matChrome));
        engGroup.add(makeMesh(`engine_exhaust_cone_${side}`, nozzleGeo, matMetal));

        // Accent band around nacelle
        const bandGeo = makeLatheProfile([
            [L.rEngine * 1.015, 0.18 * S],
            [L.rEngine * 1.03, 0.20 * S],
            [L.rEngine * 1.03, 0.34 * S],
            [L.rEngine * 1.015, 0.36 * S]
        ], lodSeg(16, 10));
        bandGeo.rotateX(Math.PI * 0.5);
        engGroup.add(makeMesh(`engine_stripe_${side}`, bandGeo, matStripe));
        bandGeo.dispose();

        // Dark interior fan backplate (prevents see-through)
        const backplateGeo = makeLatheProfile([[0.001, 0.36 * S], [L.rEngine * 0.78, 0.36 * S], [L.rEngine * 0.78, 0.40 * S], [0.001, 0.40 * S]], lodSeg(12, 8));
        backplateGeo.rotateX(Math.PI * 0.5);
        engGroup.add(makeMesh(`engine_fan_backplate_${side}`, backplateGeo, matTrim));
        backplateGeo.dispose();

        // Rotating turbofan hub & blades
        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${side}_pivot`, engGroup, [0, 0, 0], {
            role: 'rotor_spin',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 140, spinAxis: 'z' }
        }));
        fanPivot.add(makeMesh(`engine_spinner_${side}`, spinnerGeo, matChrome));
        for (let b = 0; b < 8; b++) {
            const ang = (b / 8) * Math.PI * 2;
            const blade = makeMesh(`fan_blade_${side}_${b + 1}`, fanBladeGeo, matMetal);
            blade.position.set(Math.cos(ang) * L.rEngine * 0.38, Math.sin(ang) * L.rEngine * 0.38, 0.46 * S);
            blade.rotation.set(0.32, 0, ang + Math.PI * 0.5);
            fanPivot.add(blade);
        }

        // Aerodynamic engine mounting pylon connecting fuselage to nacelle
        const pylonGeo = makeLoftSurface([
            [sgn * 0.44 * S, L.fuseCenterY + 0.08 * S, L.engineZ - 0.04 * S],
            [sgn * (L.engineX - L.rEngine * 0.78), L.engineY - 0.02 * S, L.engineZ - 0.04 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.13 * S, chord: 0.86 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.76 * S }
        ], {
            tubularSeg: 6,
            radialSeg: 10,
            normalHint: [0, 1, 0],
            binormalHint: [0, 0, 1],
            mirrorSide: side
        });
        fuselagePivot.add(makeMesh(`engine_pylon_${side}`, pylonGeo, matBelly));
        pylonGeo.dispose();

        addSocket(`thruster_fx_${eIdx + 1}`, engGroup, [0, 0, -0.98 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nacelleOuterGeo.dispose();
    intakeLipGeo.dispose();
    nozzleGeo.dispose();
    spinnerGeo.dispose();
    fanBladeGeo.dispose();

    // ---- 8. T-Tail Empennage (Dorsal Spine, Vertical Fin, Swept Rudder, High Horizontal Stabilizers) ----
    // Upward dorsal spine (normalHint [0,1,0], binormalHint [1,0,0]: scaleX = +Y height, scaleY = +X half-width)
    const dorsalSpineGeo = makeLoftSurface([
        [0, L.fuseCenterY + 0.46 * S, -1.05 * S],
        [0, L.fuseCenterY + 0.54 * S, -2.05 * S],
        [0, L.fuseCenterY + 0.62 * S, -2.72 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.06 * S, scaleY: 0.14 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.16 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: 0.15 * S }
    ], {
        tubularSeg: lodSeg(12, 8),
        radialSeg: 10,
        normalHint: [0, 1, 0],
        binormalHint: [1, 0, 0]
    });
    fuselagePivot.add(makeMesh('dorsal_fin_spine', dorsalSpineGeo, matBody));
    dorsalSpineGeo.dispose();

    // Swept vertical stabilizer
    const vFinPts = [
        [0, L.fuseCenterY + 0.42 * S, L.tailBaseZ],
        [0, L.fuseCenterY + 1.24 * S, -3.02 * S],
        [0, L.tailTopY, L.tailTopZ]
    ];
    const vFinGeo = makeLoftSurface(vFinPts, [
        { t: 0.0, profile: 'airfoil', thickness: 0.18 * S, chord: 1.46 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.14 * S, chord: 1.12 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.86 * S }
    ], {
        tubularSeg: lodSeg(14, 8),
        radialSeg: lodSeg(12, 8),
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1]
    });
    const vFinMesh = markNamedPart(makeMesh('vertical_stabilizer', vFinGeo, matBody));
    vFinGeo.dispose();
    fuselagePivot.add(vFinMesh);

    // Mount 512px tail registration decals cleanly within local airfoil chord
    mountSurfaceDecal('tail_livery_l', vFinMesh, tailDecalMat, [0.74 * S, 0.37 * S], {
        face: '+x',
        surfaceOffset: 0.006 * S,
        offsetUV: [-0.08 * S, 0.06 * S],
        conformToSurface: 'auto',
        parent: fuselagePivot
    });
    mountSurfaceDecal('tail_livery_r', vFinMesh, tailDecalMat, [0.74 * S, 0.37 * S], {
        face: '-x',
        surfaceOffset: 0.006 * S,
        offsetUV: [0.08 * S, 0.06 * S],
        conformToSurface: 'auto',
        parent: fuselagePivot
    });

    // Forward cabin executive crest decals
    mountSurfaceDecal('fuselage_crest_l', fuselageMesh, crestDecalMat, [0.58 * S, 0.21 * S], {
        face: '+x',
        surfaceOffset: 0.005 * S,
        offsetUV: [-2.12 * S, 0.06 * S],
        conformToSurface: 'auto',
        parent: fuselagePivot
    });
    mountSurfaceDecal('fuselage_crest_r', fuselageMesh, crestDecalMat, [0.58 * S, 0.21 * S], {
        face: '-x',
        surfaceOffset: 0.005 * S,
        offsetUV: [2.12 * S, 0.06 * S],
        conformToSurface: 'auto',
        parent: fuselagePivot
    });

    // Articulated swept rudder aligned to vertical fin trailing-edge sweep
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.fuseCenterY + 1.24 * S, -3.56 * S], {
        role: 'flight_surface',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.52, 0, 0] });
    const rudderMesh = makeMesh(
        'rudder_blade',
        bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 1.32 * S, 0.24 * S, 0.016 * S, 1, 2.5)),
        matStripe
    );
    rudderMesh.position.set(0, 0, -0.10 * S);
    rudderOffset.add(rudderMesh);

    // T-Tail bullet fairing at top of vertical stabilizer
    const bulletGeo = makeLatheProfile([
        [0.001, -0.58 * S], [0.085 * S, -0.36 * S], [0.115 * S, 0.08 * S], [0.092 * S, 0.42 * S], [0.001, 0.62 * S]
    ], lodSeg(14, 10));
    bulletGeo.rotateX(Math.PI * 0.5);
    const tTailBullet = makeMesh('t_tail_bullet_fairing', bulletGeo, matAccent);
    tTailBullet.position.set(0, L.tailTopY - 0.02 * S, L.tailTopZ + 0.02 * S);
    bulletGeo.dispose();
    fuselagePivot.add(tTailBullet);

    // High-mounted swept horizontal stabilizers + articulated elevators
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hStabGeo = makeLoftSurface([
            [sgn * 0.04 * S, L.tailTopY - 0.02 * S, L.tailTopZ + 0.04 * S],
            [sgn * L.hStabHalfSpan, L.tailTopY - 0.06 * S, L.tailTopZ - 0.56 * S]
        ], [
            { t: 0.0, profile: 'airfoil', thickness: 0.095 * S, chord: 0.78 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.052 * S, chord: 0.40 * S }
        ], {
            tubularSeg: lodSeg(10, 6),
            radialSeg: lodSeg(10, 8),
            normalHint: [0, 1, 0],
            binormalHint: [0, 0, 1],
            mirrorSide: side
        });
        fuselagePivot.add(markNamedPart(makeMesh(`hstab_${side}`, hStabGeo, matBody)));
        hStabGeo.dispose();

        const elevPivot = markNamedPart(mountPivotAtLocal(`elevator_${side}_pivot`, fuselagePivot, [
            sgn * (L.hStabHalfSpan * 0.52),
            L.tailTopY - 0.04 * S,
            L.tailTopZ - 0.54 * S
        ], {
            role: 'flight_surface',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-22, 22] }
        }));
        const elevOffset = makeOffsetGroup(elevPivot, `elevator_${side}_offset`, { rot: [0, -sgn * 0.36, 0] });
        const elevMesh = makeMesh(
            `elevator_blade_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.hStabHalfSpan * 0.78, 0.036 * S, 0.14 * S, 0.01 * S, 1, 2.5)),
            matBelly
        );
        elevMesh.position.set(0, 0, -0.06 * S);
        elevOffset.add(elevMesh);
    }

    // ---- 9. Dorsal SATCOM Radome, VHF Blade Antennas, Pitot Probes & Beacons ----
    if (hasWinglets) {
        const satcomGeo = makeLoftSurface([
            [0, L.crownY - 0.02 * S, -0.82 * S],
            [0, L.crownY + 0.02 * S, -0.22 * S],
            [0, L.crownY - 0.02 * S, 0.42 * S]
        ], [
            { t: 0.0, profile: 'd_trim', scaleX: 0.04 * S, scaleY: 0.10 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.22 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.04 * S, scaleY: 0.09 * S }
        ], {
            tubularSeg: lodSeg(12, 8),
            radialSeg: 10,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0]
        });
        fuselagePivot.add(markNamedPart(makeMesh('dorsal_satcom_radome', satcomGeo, matBody)));
        satcomGeo.dispose();
    }

    // Centerline shark-fin VHF antennas
    const bladePts = [[0, 0], [0.16 * S, 0], [0.06 * S, 0.16 * S], [-0.04 * S, 0.16 * S]];
    const vhfGeo = makeBeveledExtrude(bladePts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });
    for (const [idx, az] of [0.96 * S, -1.36 * S].entries()) {
        const vhf = makeMesh(`vhf_antenna_${idx + 1}`, vhfGeo, matAccent);
        vhf.position.set(0, L.crownY - 0.02 * S, az);
        fuselagePivot.add(vhf);
    }
    vhfGeo.dispose();

    // Nose cheek pitot tubes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `pitot_probe_${tag}`,
            [sgn * 0.34 * S, L.fuseCenterY - 0.16 * S, 3.04 * S],
            [sgn * 0.42 * S, L.fuseCenterY - 0.16 * S, 3.24 * S],
            0.011 * S,
            matChrome,
            { parent: fuselagePivot }
        );
    }

    // Anti-collision red beacons (dorsal + ventral) & tail strobe
    const topBeacon = makeMesh('beacon_dorsal', makeRoundedBox(0.055 * S, 0.05 * S, 0.075 * S, 0.018 * S, 1, 2.6), matNavRed, false);
    topBeacon.position.set(0, L.tailTopY + 0.08 * S, L.tailTopZ - 0.08 * S);
    const botBeacon = makeMesh('beacon_ventral', makeRoundedBox(0.055 * S, 0.045 * S, 0.075 * S, 0.018 * S, 1, 2.6), matNavRed, false);
    botBeacon.position.set(0, L.bellyY - 0.02 * S, -1.56 * S);
    const tailStrobe = makeMesh('tail_strobe_light', makeRoundedBox(0.045 * S, 0.045 * S, 0.055 * S, 0.014 * S, 1, 2.6), matLandingLight, false);
    tailStrobe.position.set(0, L.tailTopY - 0.02 * S, L.tailTopZ - 0.56 * S);
    fuselagePivot.add(topBeacon, botBeacon, tailStrobe);

    // ---- 10. Tricycle Landing Gear (Retractable Pivots + Yoke Axles + Radial-AO Wheels) ----
    // 10A. Nose Gear
    const noseBayY = L.bellyY + 0.12 * S;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, noseBayY, L.noseGearZ], {
        role: 'landing_gear_retract',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-90, 0] }
    }));
    const noseStrutDrop = noseBayY - L.rWheelNose;
    makeStrutBetween('nose_oleo_upper', [0, 0.04 * S, 0], [0, -noseStrutDrop * 0.58, 0], 0.036 * S, matMetal, { parent: gearFrontPivot });
    makeStrutBetween('nose_oleo_chrome', [0, -noseStrutDrop * 0.50, 0], [0, -noseStrutDrop + 0.09 * S, 0], 0.024 * S, matChrome, { parent: gearFrontPivot });
    makeStrutBetween('nose_drag_brace', [0, -0.02 * S, -0.22 * S], [0, -noseStrutDrop * 0.48, 0], 0.018 * S, matMetal, { parent: gearFrontPivot });

    const noseLight = makeMesh('nose_taxi_light', makeRoundedBox(0.075 * S, 0.055 * S, 0.045 * S, 0.012 * S, 1, 2.6), matLandingLight, false);
    noseLight.position.set(0, -noseStrutDrop * 0.42, 0.045 * S);
    gearFrontPivot.add(noseLight);

    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', gearFrontPivot, [0, -noseStrutDrop, 0], {
        role: 'wheel_steer',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-45, 45] }
    }));
    // Horizontal yoke & axle stub so oleo strut never slices through nose tires
    const noseForkY = 0.09 * S;
    makeStrutBetween('nose_fork_l', [0, noseForkY, 0], [0.09 * S, 0, 0], 0.018 * S, matMetal, { parent: steerFrontPivot });
    makeStrutBetween('nose_fork_r', [0, noseForkY, 0], [-0.09 * S, 0, 0], 0.018 * S, matMetal, { parent: steerFrontPivot });
    makeStrutBetween('nose_axle_stub', [-0.12 * S, 0, 0], [0.12 * S, 0, 0], 0.020 * S, matChrome, { parent: steerFrontPivot });

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, 0, 0], {
        role: 'wheel_roll',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    for (const [sIdx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? 1 : -1;
        const wHost = makeGroup(`nose_wheel_host_${side}`);
        wHost.position.set(sgn * 0.095 * S, 0, 0);
        wheelFrontPivot.add(wHost);
        buildVehicleWheel(`wheel_nose_${side}`, wHost, {
            scale: S,
            wheelR: L.rWheelNose,
            tireW: L.tireWNose,
            side,
            spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        if (sIdx === 0) {
            const bayDoorGeo = makeRoundedBox(0.022 * S, 0.24 * S, 0.56 * S, 0.006 * S, 1, 2.5);
            for (const dSgn of [-1, 1]) {
                const door = makeMesh(`nose_gear_door_${dSgn > 0 ? 'l' : 'r'}`, bayDoorGeo, matBelly);
                door.position.set(dSgn * 0.16 * S, noseBayY - 0.10 * S, L.noseGearZ - 0.08 * S);
                door.rotation.z = dSgn * 0.12;
                fuselagePivot.add(door);
            }
            bayDoorGeo.dispose();
        }
    }

    // 10B. Left & Right Main Landing Gear
    const mainMountY = L.wingRootY - 0.02 * S;
    const mainDrop = mainMountY - L.rWheelMain;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [sgn * L.mainGearX, mainMountY, L.mainGearZ], {
            role: 'landing_gear_retract',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-90, 0] : [0, 90] }
        }));
        makeStrutBetween(`main_oleo_upper_${side}`, [0, 0.05 * S, 0], [0, -mainDrop * 0.58, 0], 0.044 * S, matMetal, { parent: gearPivot });
        makeStrutBetween(`main_oleo_chrome_${side}`, [0, -mainDrop * 0.50, 0], [0, -mainDrop, 0], 0.030 * S, matChrome, { parent: gearPivot });
        makeStrutBetween(`main_side_brace_${side}`, [-sgn * 0.34 * S, -0.02 * S, 0], [0, -mainDrop * 0.54, 0], 0.022 * S, matMetal, { parent: gearPivot });

        // Strut fairing door mounted on outer side of strut
        const strutDoor = makeMesh(
            `main_gear_door_${side}`,
            makeRoundedBox(0.024 * S, mainDrop * 0.62, 0.30 * S, 0.008 * S, 1, 2.5),
            matBelly
        );
        strutDoor.position.set(sgn * 0.065 * S, -mainDrop * 0.34, 0);
        gearPivot.add(strutDoor);

        // Horizontal axle stub carrying twin main wheels cleanly outboard/inboard of strut
        makeStrutBetween(`main_axle_${side}`, [-0.15 * S, -mainDrop, 0], [0.15 * S, -mainDrop, 0], 0.026 * S, matChrome, { parent: gearPivot });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [0, -mainDrop, 0], {
            role: 'wheel_roll',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        }));
        for (const wSgn of [-1, 1]) {
            const subTag = wSgn > 0 ? 'in' : 'out';
            const wHost = makeGroup(`main_wheel_host_${side}_${subTag}`);
            wHost.position.set(wSgn * 0.115 * S, 0, 0);
            wPivot.add(wHost);
            buildVehicleWheel(`wheel_main_${side}_${subTag}`, wHost, {
                scale: S,
                wheelR: L.rWheelMain,
                tireW: L.tireWMain,
                side,
                spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // ---- 11. Sockets & Low-Poly Analytical Colliders ----
    addSocket('driver_seat', fuselagePivot, [0, L.fuseCenterY - 0.08 * S, 2.28 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    for (let p = 0; p < 4; p++) {
        const sideSgn = p % 2 === 0 ? 1 : -1;
        const rowZ = p < 2 ? 0.62 * S : -0.44 * S;
        addSocket(`passenger_seat_${p + 1}`, fuselagePivot, [sideSgn * 0.24 * S, L.fuseCenterY - 0.14 * S, rowZ], [0, 0, 0], {
            accepts: ['character_driver', 'character_rider']
        });
    }

    addAutoCollider(fuselageMesh, { name: 'col_jet_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_jet_wing_${side}`,
            type: 'box',
            parentNode: fuselagePivot,
            center: [sgn * (L.halfSpan * 0.52), (L.wingRootY + L.wingTipY) * 0.5, (L.wingRootZ + L.wingTipZ) * 0.5],
            halfExtents: [L.halfSpan * 0.48, 0.16 * S, 0.62 * S],
            rot: [0, -sgn * 0.34, sgn * 0.08],
            layer: 'vehicle'
        });
    }
    addCollider({
        name: 'col_jet_tail',
        type: 'box',
        parentNode: fuselagePivot,
        center: [0, L.tailTopY - 0.68 * S, -3.12 * S],
        halfExtents: [L.hStabHalfSpan, 0.88 * S, 0.84 * S],
        rot: [0, 0, 0],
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
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4)),
            wheelbase: Number((L.noseGearZ - L.mainGearZ).toFixed(4))
        }
    });
}