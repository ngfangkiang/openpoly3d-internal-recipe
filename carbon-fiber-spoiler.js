// Asset: carbon_fiber_spoiler | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted 3D swept carbon fiber GT rear wing with CNC swan-neck stanchions, articulated DRS flap & showroom plinth.

export const meta = {
    id: 'carbon_fiber_spoiler',
    name: 'Carbon Fiber GT Rear Spoiler',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.82, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'automotive_aero_part'],
    sceneTags: ['carbon_fiber', 'spoiler', 'gt_wing', 'motorsport', 'automotive', 'ecommerce', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_carbon', options: ['stealth_carbon', 'track_crimson', 'gt_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.42, min: 1.18, max: 1.62, step: 0.02 },
        dualPlane: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'GT3 Carbon Dual-Plane', values: { colorway: 'stealth_carbon', accentColor: '', wingSpan: 1.42, dualPlane: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Single-Blade', values: { colorway: 'stealth_carbon', accentColor: '', wingSpan: 1.18, dualPlane: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Time-Attack Wide Wing', values: { colorway: 'gt_gold', accentColor: '', wingSpan: 1.62, dualPlane: true, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Pit-Lane DRS', values: { colorway: 'track_crimson', accentColor: '#FF2A4B', wingSpan: 1.50, dualPlane: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Track Crimson Bare Wing', values: { colorway: 'track_crimson', accentColor: '', wingSpan: 1.34, dualPlane: true, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forged_racing_wheel', 'ceramic_brake_caliper', 'titanium_exhaust_muffler', 'carbon_racing_bucket_seat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLoftSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_carbon', 'track_crimson', 'gt_gold'], 'stealth_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.18, 1.62, 1.42);
    const dualPlane = options.dualPlane !== undefined ? Boolean(options.dualPlane) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, dualPlane, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        stealth_carbon: { carbon: '#22262E', dryCarbon: '#303642', metal: '#4A5260', accent: '#D63848', plinth: '#1E222A', led: '#FF2A4B' },
        track_crimson: { carbon: '#1F232B', dryCarbon: '#2E343E', metal: '#A8B4C2', accent: '#C93B4B', plinth: '#232730', led: '#FF3B5C' },
        gt_gold: { carbon: '#23262D', dryCarbon: '#333844', metal: '#D4A24C', accent: '#E6B655', plinth: '#24221F', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_carbon;
    const accentHex = resolveHex(accentColor, pal.accent);
    const ledHex = resolveHex(accentColor, pal.led);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        dualPlane,
        hasPedestal,
        span: wingSpan * S,
        halfSpan: wingSpan * 0.5 * S,
        chordCenter: 0.30 * S,
        chordTip: 0.23 * S,
        stanchionX: Math.min(wingSpan * 0.25, 0.36) * S,
        stanchionH: 0.34 * S,
        plinthW: Math.max(0.86, wingSpan * 0.64) * S,
        plinthH: 0.12 * S,
        plinthD: 0.48 * S,
        baseY: hasPedestal ? 0.12 * S : 0.0,
        wingY: (hasPedestal ? 0.12 : 0.0) * S + 0.35 * S,
        endplateH: (dualPlane ? 0.24 : 0.18) * S,
        endplateL: (dualPlane ? 0.38 : 0.32) * S,
        endplateThick: 0.014 * S
    });

    const matCarbon = makeMat('mat_carbon_weave', 'primary_surface', {
        color: pal.carbon, roughness: 0.34, metalness: 0.14,
        microKind: 'carbon_weave', normalScale: 0.85,
        hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.12
    });
    const matDryCarbon = makeMat('mat_carbon_matte', 'secondary_trim', {
        color: pal.dryCarbon, roughness: 0.56, metalness: 0.08,
        microKind: 'carbon_weave', normalScale: 0.65
    });
    const matMetal = makeMat('mat_cnc_aluminum', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_anodized_accent', 'metal_hardware', {
        color: accentHex, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_plinth_rubber', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLed = makeMat('mat_fia_led', 'emissive_core', {
        color: ledHex, roughness: 0.10, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLens = makeMat('mat_led_lens', 'glass_clear', {
        color: '#2A1820', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_carbon;
        const aHex = rHex(applied.accentColor, p.accent);
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_carbon_weave) matByName.mat_carbon_weave.color.set(p.carbon);
        if (matByName.mat_carbon_matte) matByName.mat_carbon_matte.color.set(p.dryCarbon);
        if (matByName.mat_cnc_aluminum) matByName.mat_cnc_aluminum.color.set(p.metal);
        if (matByName.mat_anodized_accent) matByName.mat_anodized_accent.color.set(aHex);
        if (matByName.mat_plinth_rubber) matByName.mat_plinth_rubber.color.set(p.plinth);
        if (matByName.mat_fia_led) {
            matByName.mat_fia_led.color.set(lHex);
            setDayEmissive(matByName.mat_fia_led, lHex, 0.30);
            setNightEmissive(matByName.mat_fia_led, lHex, 1.65);
        }
    });

    // 1. Optional Showroom Display Plinth + Front Spec Plaque
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'spoiler_display_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const topDeck = makeMesh(
            'plinth_top_trim',
            makeRoundedBox(L.plinthW - 0.04 * S, 0.016 * S, L.plinthD - 0.04 * S, 0.006 * S, 2, 2.5),
            matDryCarbon
        );
        topDeck.position.set(0, L.plinthH + 0.002 * S, 0);
        animGroup.add(topDeck);

        const footGeo = makeRoundedBox(0.10 * S, 0.022 * S, 0.10 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.42), 0.011 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'plinth_spec_bezel',
            makeRoundedBox(0.34 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_spoiler_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12151C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = accentHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = accentHex;
            ctx2d.fillRect(24, 24, 14, h - 48);
            ctx2d.fillStyle = '#F4F7FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('GT3 CARBON AERO', 56, 68, w - 80);
            ctx2d.fillStyle = '#9BA7B8';
            ctx2d.font = '600 22px monospace';
            ctx2d.fillText('2X2 TWILL · CNC BILLET · 240KG DF', 56, 114, w - 80);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
            nightEmissive: ledHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
        });
        mountSurfaceDecal('plinth_spec_face', plaqueHousing, matPlaque, [0.30 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Trunk-Mount Baseplates, Rubber Gaskets & CNC Swan-Neck Stanchions
    const gasketGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.24 * S, 0.006 * S, 2, 2.4);
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.016 * S, 0.21 * S, 0.007 * S, 2, 2.5));
    const rBolt = 0.0085 * S;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012 * S, 6);

    const stanchionPts = [
        [0.075 * S, 0.0],
        [-0.085 * S, 0.0],
        [-0.145 * S, L.stanchionH * 0.56],
        [-0.095 * S, L.stanchionH * 0.94],
        [0.035 * S, L.stanchionH * 1.06],
        [0.070 * S, L.stanchionH * 1.01],
        [-0.015 * S, L.stanchionH * 0.88],
        [-0.055 * S, L.stanchionH * 0.52],
        [0.035 * S, L.stanchionH * 0.14]
    ];
    const stanchionHole = [
        [-0.025 * S, L.stanchionH * 0.22],
        [-0.088 * S, L.stanchionH * 0.50],
        [-0.072 * S, L.stanchionH * 0.72],
        [-0.028 * S, L.stanchionH * 0.52]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, 0.024 * S, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2, holes: [stanchionHole]
    }));

    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.085 * S, 0.008 * S, 2, 2.5));
    const rPin = 0.009 * S;
    const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.056 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.stanchionX;

        const gasket = makeMesh(`mount_gasket_${tag}`, gasketGeo, matRubber);
        gasket.position.set(px, L.baseY + 0.006 * S, 0);
        animGroup.add(gasket);

        const basePlate = markNamedPart(makeMesh(`mount_baseplate_${tag}`, basePlateGeo, matMetal));
        basePlate.position.set(px, L.baseY + 0.019 * S, 0);
        animGroup.add(basePlate);

        for (const bx of [-0.022 * S, 0.022 * S]) {
            for (const bz of [-0.074 * S, 0.074 * S]) {
                const bolt = makeMesh(`mount_bolt_${tag}_${bx > 0 ? 'i' : 'o'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matAccent);
                bolt.position.set(px + bx, L.baseY + 0.028 * S, bz);
                animGroup.add(bolt);
            }
        }

        const stanchion = markNamedPart(makeMesh(`swan_neck_stanchion_${tag}`, stanchionGeo, matMetal));
        stanchion.position.set(px, L.baseY + 0.018 * S, 0);
        animGroup.add(stanchion);

        const clevis = makeMesh(`wing_mount_clevis_${tag}`, clevisGeo, matAccent);
        clevis.position.set(px, L.wingY + 0.016 * S, 0.018 * S);
        animGroup.add(clevis);

        const pin = makeMesh(`wing_clevis_pin_${tag}`, pinGeo, matMetal);
        pin.position.set(px, L.wingY + 0.016 * S, 0.022 * S);
        animGroup.add(pin);

        // Rear adjustable turnbuckle strut bridging stanchion spine to underside wing spar
        const rStrut = 0.008 * S;
        makeStrutBetween(
            `angle_turnbuckle_${tag}`,
            [px, L.baseY + L.stanchionH * 0.52, -0.095 * S],
            [px, L.wingY - 0.012 * S, -0.068 * S],
            [rStrut, rStrut],
            matAccent,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }
    gasketGeo.dispose();
    basePlateGeo.dispose();
    boltGeo.dispose();
    stanchionGeo.dispose();
    clevisGeo.dispose();
    pinGeo.dispose();

    // 3. Sculpted Inverted-Camber Carbon Fiber Mainplane (Swept + Center-Chord Swell)
    // Right-handed loft frame along +X: normalHint [0, 1, 0] (+u -> +Y), binormalHint [0, 0, 1] (+v -> +Z)
    const airfoilLoop = [
        [0.000, 0.50],
        [0.024, 0.44],
        [0.042, 0.30],
        [0.048, 0.12],
        [0.042, -0.10],
        [0.028, -0.32],
        [0.012, -0.50],
        [-0.008, -0.50],
        [-0.036, -0.30],
        [-0.072, -0.08],
        [-0.098, 0.14],
        [-0.082, 0.32],
        [-0.042, 0.45]
    ];

    const spanFracs = [-1.0, -0.72, -0.36, 0.0, 0.36, 0.72, 1.0];
    const mainPath = [];
    const mainStations = [];
    for (let i = 0; i < spanFracs.length; i++) {
        const u = spanFracs[i];
        const absU = Math.abs(u);
        const archY = (1 - absU * absU) * 0.014 * S;
        const sweepZ = -absU * absU * 0.045 * S;
        const chord = L.chordCenter + (L.chordTip - L.chordCenter) * (absU * absU);
        const thickScale = chord * 0.86;
        mainPath.push([u * L.halfSpan, L.wingY + archY, sweepZ]);
        mainStations.push({
            t: i / (spanFracs.length - 1),
            profile: airfoilLoop,
            scaleX: thickScale,
            scaleY: chord,
            twistDeg: -6.5 - absU * 2.0
        });
    }
    const mainWingGeo = makeLoftSurface(mainPath, mainStations, {
        tubularSeg: 28, radialSeg: 14,
        normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const mainWing = markNamedPart(makeMesh('carbon_wing_mainplane', mainWingGeo, matCarbon));
    animGroup.add(mainWing);

    // Trailing-edge Gurney flap lip & under-wing vortex strakes
    const gurneyGeo = makeRoundedBox(L.span * 0.96, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const gurneyFlap = makeMesh('wing_gurney_flap', gurneyGeo, matDryCarbon);
    gurneyFlap.position.set(0, L.wingY + 0.034 * S, -L.chordCenter * 0.49 - 0.018 * S);
    gurneyFlap.rotation.x = 0.22;
    animGroup.add(gurneyFlap);

    const strakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, L.chordCenter * 0.68, 0.003 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const strake = makeMesh(`underwing_vortex_strake_${sx > 0 ? 'l' : 'r'}`, strakeGeo, matDryCarbon);
        strake.position.set(sx * L.halfSpan * 0.66, L.wingY - 0.022 * S, -0.02 * S);
        animGroup.add(strake);
    }
    strakeGeo.dispose();

    // Center upper deck carbon crest badge
    const matCenterBadge = makeCanvasDecal('mat_wing_center_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C23';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AERO // GT', w * 0.5, h * 0.64, w - 44);
    }, { width: 512, height: 128, transparent: false });
    mountSurfaceDecal('wing_center_crest', mainWing, matCenterBadge, [0.22 * S, 0.055 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -0.01 * S], parent: animGroup
    });

    // 4. Optional Articulated Dual-Plane DRS Flap + Rear FIA Rain/Brake LED Pod
    if (L.dualPlane) {
        const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, L.wingY + 0.088 * S, -0.085 * S], {
            role: 'drs_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 6] }
        }));
        const flapOffset = makeOffsetGroup(flapPivot, 'flap_rest_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const flapPath = [];
        const flapStations = [];
        const flapSpanHalf = L.halfSpan - 0.012 * S;
        for (let i = 0; i < spanFracs.length; i++) {
            const u = spanFracs[i];
            const absU = Math.abs(u);
            const archY = (1 - absU * absU) * 0.010 * S;
            const sweepZ = -absU * absU * 0.036 * S;
            const fChord = (0.14 - 0.025 * absU * absU) * S;
            flapPath.push([u * flapSpanHalf, archY, sweepZ]);
            flapStations.push({
                t: i / (spanFracs.length - 1),
                profile: airfoilLoop,
                scaleX: fChord * 0.80,
                scaleY: fChord,
                twistDeg: -14.0 - absU * 2.0
            });
        }
        const drsFlapGeo = makeLoftSurface(flapPath, flapStations, {
            tubularSeg: 24, radialSeg: 12,
            normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        const drsFlap = markNamedPart(makeMesh('carbon_drs_upper_flap', drsFlapGeo, matCarbon));
        flapOffset.add(drsFlap);

        // Central hydraulic DRS actuator pod & rear FIA LED brake/rain strip
        const actuatorPod = markNamedPart(makeMesh(
            'drs_actuator_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.135 * S, 0.014 * S, 2, 2.5)),
            matDryCarbon
        ));
        actuatorPod.position.set(0, L.wingY + 0.048 * S, -0.088 * S);
        animGroup.add(actuatorPod);

        const ledBar = markNamedPart(makeMesh(
            'fia_rain_led_strip',
            makeRoundedBox(0.046 * S, 0.040 * S, 0.016 * S, 0.004 * S, 2, 2.4),
            matLed,
            false
        ));
        ledBar.position.set(0, L.wingY + 0.048 * S, -0.156 * S);
        animGroup.add(ledBar);

        const ledLens = makeMesh(
            'fia_rain_led_lens',
            makeRoundedBox(0.052 * S, 0.046 * S, 0.008 * S, 0.003 * S, 2, 2.4),
            matLens,
            false
        );
        ledLens.position.set(0, L.wingY + 0.048 * S, -0.162 * S);
        animGroup.add(ledLens);

        const rLink = 0.0065 * S;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `drs_linkage_${tag}`,
                [sx * L.stanchionX, L.wingY + 0.020 * S, -0.045 * S],
                [sx * L.stanchionX, L.wingY + 0.086 * S, -0.078 * S],
                [rLink, rLink],
                matAccent,
                { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // 5. Sculpted Carbon Endplates + Louver Trim + 512px Livery Decals
    const epFront = L.endplateL * 0.44;
    const epRear = -L.endplateL * 0.56;
    const epTop = L.endplateH * (L.dualPlane ? 0.68 : 0.46);
    const epBot = -L.endplateH * 0.42;
    const endplatePts = [
        [epFront, epBot + 0.025 * S],
        [epFront * 0.72, epTop * 0.72],
        [epRear * 0.25, epTop],
        [epRear, epTop * 0.94],
        [epRear * 0.92, epBot],
        [epFront * 0.45, epBot]
    ];
    const endplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endplatePts, L.endplateThick, 0.004 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }));

    const louverGeo = makeRoundedBox(0.008 * S, 0.016 * S, L.endplateL * 0.56, 0.003 * S, 2, 2.4);
    const rEpBolt = 0.007 * S;
    const epBoltGeo = new THREE.CylinderGeometry(rEpBolt, rEpBolt, 0.010 * S, 6);
    epBoltGeo.rotateZ(Math.PI * 0.5);

    const matEndplateDecal = makeCanvasDecal('mat_endplate_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = accentHex;
        ctx2d.beginPath();
        ctx2d.moveTo(32, h * 0.22);
        ctx2d.lineTo(w - 32, h * 0.22);
        ctx2d.lineTo(w - 58, h * 0.38);
        ctx2d.lineTo(18, h * 0.38);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('GT-01', 48, h * 0.76, w - 96);
    }, { width: 512, height: 256 });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const epX = sx * (L.halfSpan - 0.004 * S);
        const epMesh = markNamedPart(makeMesh(`carbon_endplate_${tag}`, endplateGeo, matCarbon));
        epMesh.position.set(epX, L.wingY + 0.010 * S, -0.045 * S);
        animGroup.add(epMesh);

        const louver = makeMesh(`endplate_accent_strip_${tag}`, louverGeo, matAccent);
        louver.position.set(epX + sx * (L.endplateThick * 0.5 + 0.002 * S), L.wingY - 0.042 * S, -0.055 * S);
        animGroup.add(louver);

        for (const bz of [0.035 * S, -0.105 * S]) {
            const bolt = makeMesh(`endplate_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, epBoltGeo, matMetal);
            bolt.position.set(epX + sx * (L.endplateThick * 0.5 + 0.003 * S), L.wingY + 0.006 * S, bz);
            animGroup.add(bolt);
        }

        mountSurfaceDecal(`endplate_decal_${tag}`, epMesh, matEndplateDecal, [L.endplateL * 0.56, L.endplateH * 0.42], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    endplateGeo.dispose();
    louverGeo.dispose();
    epBoltGeo.dispose();

    // 6. Standard Showcase Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.wingY + (L.dualPlane ? 0.24 : 0.16) * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('trunk_mount', animGroup, [0, L.baseY, 0], [0, 0, 0], {
        provides: 'prop_small'
    });
    addAutoCollider(animGroup, { name: 'col_spoiler_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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