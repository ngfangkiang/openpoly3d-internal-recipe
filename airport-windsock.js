// Asset: airport_windsock | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism (360-deg wind vane yaw)
// Features: Segmented runway circle plinth, hinged frangible mast, 5-band striped cone, optional ICAO floodlight & beacon kit

export const meta = {
    id: 'airport_windsock',
    name: 'Airport Windsock',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wind_indicator', 'rotary_vane', 'aviation_beacon'],
    sceneTags: ['airport', 'windsock', 'runway', 'aviation', 'beacon', 'machinery', 'weather'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'icao_orange', options: ['icao_orange', 'faa_red_white', 'heliport_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 4.0, min: 3.2, max: 5.2, step: 0.2 },
        windStrength: { type: 'number', group: 'state', default: 0.75, min: 0.15, max: 1.0, step: 0.05 },
        hasLightKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'ICAO Runway Standard',
            values: { colorway: 'icao_orange', accentColor: '', mastHeight: 4.0, windStrength: 0.75, hasLightKit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Airfield Pole',
            values: { colorway: 'faa_red_white', accentColor: '', mastHeight: 3.2, windStrength: 0.50, hasLightKit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall International Beacon',
            values: { colorway: 'icao_orange', accentColor: '', mastHeight: 5.2, windStrength: 0.95, hasLightKit: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Illuminated Runway',
            values: { colorway: 'faa_red_white', accentColor: '#FF2E3B', mastHeight: 4.2, windStrength: 0.85, hasLightKit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Calm Heliport Unlit',
            values: { colorway: 'heliport_yellow', accentColor: '#FF9E2C', mastHeight: 4.0, windStrength: 0.20, hasLightKit: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_radar_tower', 'runway_approach_light', 'baggage_tug_tractor', 'airport_boarding_stairs'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['icao_orange', 'faa_red_white', 'heliport_yellow'], 'icao_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 3.2, 5.2, 4.0);
    const windStrength = clamp(options.windStrength, 0.15, 1.0, 0.75);
    const hasLightKit = options.hasLightKit !== undefined ? Boolean(options.hasLightKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, windStrength, hasLightKit, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        icao_orange: {
            sock: '#F26419', sockWhite: '#F4F7FA', mast: '#DCE3EA',
            stripe: '#E05315', hardware: '#B8C4D0', dark: '#363D47',
            concrete: '#8A919B', beacon: '#FF2E3B', flood: '#FFF2CC'
        },
        faa_red_white: {
            sock: '#D62828', sockWhite: '#F6F8FB', mast: '#E6ECF2',
            stripe: '#C92A2A', hardware: '#BCC8D4', dark: '#323842',
            concrete: '#828A94', beacon: '#FF3B30', flood: '#FFEFC2'
        },
        heliport_yellow: {
            sock: '#F5B700', sockWhite: '#F5F7FA', mast: '#4B5563',
            stripe: '#E09F00', hardware: '#C4CFD9', dark: '#2D333B',
            concrete: '#7F8791', beacon: '#FF9E2C', flood: '#FFF5D6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.icao_orange;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const totalMastH = mastHeight * S;
    const L = strictLayout({
        S,
        totalMastH,
        plinthH: 0.24 * S,
        rPlinth: 0.44 * S,
        rCurb: 0.86 * S,
        curbH: 0.095 * S,
        basePlateW: 0.46 * S,
        basePlateH: 0.045 * S,
        rMastBot: 0.082 * S,
        rMastTop: 0.052 * S,
        hingeY: 1.48 * S,
        boxY: 0.94 * S,
        swivelY: totalMastH - (hasLightKit ? 0.46 * S : 0.14 * S),
        rThroat: 0.25 * S,
        rTail: 0.105 * S,
        throatZ: 0.24 * S,
        sockLen: 1.56 * S,
        lightArmY: totalMastH + 0.08 * S,
        beaconY: totalMastH + 0.26 * S,
        rBeacon: 0.072 * S,
        windStrength,
        hasLightKit
    });

    const matConcrete = makeMat('mat_ws_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03
    });
    const matMast = makeMat('mat_ws_mast', 'primary_surface', {
        color: pal.mast, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matMastStripe = makeMat('mat_ws_mast_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.45
    });
    const matHardware = makeMat('mat_ws_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSwivel = makeMat('mat_ws_swivel', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matDark = makeMat('mat_ws_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.62, metalness: 0.18, microKind: 'rubber'
    });
    const matSockPrimary = makeMat('mat_ws_sock_primary', 'cloth_accent', {
        color: pal.sock, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold',
        aoAxis: 'radial_y', side: THREE.DoubleSide
    });
    const matSockWhite = makeMat('mat_ws_sock_white', 'cloth_accent', {
        color: pal.sockWhite, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold',
        aoAxis: 'radial_y', side: THREE.DoubleSide
    });
    const matBeacon = makeMat('mat_ws_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.10, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matFloodBulb = makeMat('mat_ws_flood_bulb', 'emissive_core', {
        color: pal.flood, roughness: 0.12, metalness: 0.06,
        emissive: pal.flood, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: pal.flood, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.flood, nightEmissiveIntensity: 1.55
    });
    const matGlass = makeMat('mat_ws_glass', 'glass_clear', {
        color: '#E8F4FA', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });

    const matStencil = makeCanvasDecal('mat_ws_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RWY 09/27', w * 0.5, h * 0.36, w - 48);
        ctx2d.fillStyle = pal.sock;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('WIND IND.', w * 0.5, h * 0.62, w - 48);
        ctx2d.fillStyle = '#9FB0C2';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('15 KT MAX', w * 0.5, h * 0.82, w - 48);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.icao_orange;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ws_concrete) matByName.mat_ws_concrete.color.set(p.concrete);
        if (matByName.mat_ws_mast) matByName.mat_ws_mast.color.set(p.mast);
        if (matByName.mat_ws_mast_stripe) matByName.mat_ws_mast_stripe.color.set(p.stripe);
        if (matByName.mat_ws_hardware) matByName.mat_ws_hardware.color.set(p.hardware);
        if (matByName.mat_ws_swivel) matByName.mat_ws_swivel.color.set(p.hardware);
        if (matByName.mat_ws_dark) matByName.mat_ws_dark.color.set(p.dark);
        if (matByName.mat_ws_sock_primary) matByName.mat_ws_sock_primary.color.set(p.sock);
        if (matByName.mat_ws_sock_white) matByName.mat_ws_sock_white.color.set(p.sockWhite);
        if (matByName.mat_ws_beacon) {
            matByName.mat_ws_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_ws_beacon, bHex, 0.35);
            setNightEmissive(matByName.mat_ws_beacon, bHex, 1.85);
        }
        if (matByName.mat_ws_flood_bulb) {
            matByName.mat_ws_flood_bulb.color.set(p.flood);
            setDayEmissive(matByName.mat_ws_flood_bulb, p.flood, 0.16);
            setNightEmissive(matByName.mat_ws_flood_bulb, p.flood, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth & Runway Segmented Circle Markers
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.58],
        [L.rPlinth * 0.90, L.plinthH * 0.72], [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ], 8);
    const plinth = markNamedPart(makeMesh('ws_concrete_plinth', bakeConvexEdgeHighlight(plinthGeo), matConcrete));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.curbH, 0.16 * S, 0.022 * S, 2, roleProfile.smoothness, 0.86));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const curbMat = i % 2 === 0 ? matSockWhite : matMastStripe;
        const curb = makeMesh(`ws_seg_curb_${i + 1}`, curbGeo, curbMat);
        curb.position.set(Math.sin(ang) * L.rCurb, L.curbH * 0.5, Math.cos(ang) * L.rCurb);
        curb.rotation.y = ang;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. Heavy Bolted Steel Baseplate & Gusset Fins
    const basePlate = markNamedPart(makeMesh(
        'ws_steel_baseplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateW, 0.014 * S, 2, 2.55)),
        matDark
    ));
    basePlate.position.set(0, L.plinthH + L.basePlateH * 0.46, 0);
    animGroup.add(basePlate);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.014 * S],
        [0.022 * S, 0.014 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], 6);
    const boltOff = L.basePlateW * 0.36;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ws_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * boltOff, L.plinthH + L.basePlateH * 0.88, sz * boltOff);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const gussetPts = [[0, 0], [0.145 * S, 0], [0.145 * S, 0.035 * S], [0.025 * S, 0.24 * S], [0, 0.24 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const g = makeMesh(`ws_base_gusset_${i + 1}`, gussetGeo, matHardware);
        const ang = i * Math.PI * 0.5;
        g.position.set(Math.cos(ang) * (L.rMastBot * 0.75), L.plinthH + L.basePlateH * 0.85, -Math.sin(ang) * (L.rMastBot * 0.75));
        g.rotation.y = ang;
        animGroup.add(g);
    }
    gussetGeo.dispose();

    // 3. Tapered Aviation Mast, Striping Collars & Frangible Tilt-Hinge Assembly
    const mastBotY = L.plinthH + L.basePlateH * 0.75;
    const mastTopY = L.swivelY + 0.08 * S;
    const mastGeo = makeLatheProfile([
        [0, mastBotY],
        [L.rMastBot * 1.15, mastBotY],
        [L.rMastBot, mastBotY + 0.06 * S],
        [L.rMastBot * 0.86, L.hingeY],
        [L.rMastTop * 1.06, mastTopY - 0.10 * S],
        [L.rMastTop, mastTopY],
        [0, mastTopY]
    ], 16);
    const mast = markNamedPart(makeMesh('ws_main_mast', mastGeo, matMast));
    animGroup.add(mast);
    mastGeo.dispose();

    const stripeHeights = [0.28, 0.56, 0.80];
    for (let i = 0; i < stripeHeights.length; i++) {
        const t = stripeHeights[i];
        const y0 = mastBotY + (mastTopY - mastBotY) * t;
        const hBand = 0.26 * S;
        const rBand = (L.rMastBot * (1 - t) + L.rMastTop * t) + 0.006 * S;
        const bandGeo = makeLatheProfile([
            [rBand - 0.005 * S, 0], [rBand, 0.012 * S],
            [rBand, hBand - 0.012 * S], [rBand - 0.005 * S, hBand]
        ], 16);
        const band = makeMesh(`ws_mast_stripe_${i + 1}`, bandGeo, matMastStripe);
        band.position.set(0, y0, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // Mid-mast service tilt-down hinge collar
    const rHinge = L.rMastBot * 0.88 + 0.018 * S;
    const hingeCollarGeo = makeLatheProfile([
        [rHinge - 0.015 * S, -0.09 * S], [rHinge, -0.08 * S],
        [rHinge, 0.08 * S], [rHinge - 0.015 * S, 0.09 * S]
    ], 14);
    const hingeCollar = markNamedPart(makeMesh('ws_tilt_hinge_collar', hingeCollarGeo, matDark));
    hingeCollar.position.set(0, L.hingeY, 0);
    animGroup.add(hingeCollar);
    hingeCollarGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.20 * S, 0.14 * S, 0.007 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`ws_hinge_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matHardware);
        cheek.position.set(sgn * (rHinge + 0.008 * S), L.hingeY, -0.045 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -0.14 * S], [0.016 * S, -0.14 * S], [0.016 * S, 0.14 * S], [0, 0.14 * S]], 10);
    pinGeo.rotateZ(Math.PI * 0.5);
    const hingePin = makeMesh('ws_hinge_pin', pinGeo, matHardware);
    hingePin.position.set(0, L.hingeY, -0.085 * S);
    animGroup.add(hingePin);
    pinGeo.dispose();

    // 4. Asymmetric Side Weatherproof Junction Box & Armored Conduit (Hero Asymmetry)
    const boxX = -(L.rMastBot + 0.14 * S);
    const junctionBox = markNamedPart(makeMesh(
        'ws_junction_box',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.30 * S, 0.17 * S, 0.024 * S, 0.016 * S, 0.012 * S, { upAxis: '+z' })),
        matDark
    ));
    junctionBox.position.set(boxX, L.boxY, 0);
    animGroup.add(junctionBox);

    mountSurfaceDecal('ws_rwy_stencil', junctionBox, matStencil, [0.18 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    makeStrutBetween('ws_box_bracket_top', [boxX + 0.10 * S, L.boxY + 0.09 * S, 0], [0, L.boxY + 0.09 * S, 0], 0.018 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('ws_box_bracket_bot', [boxX + 0.10 * S, L.boxY - 0.09 * S, 0], [0, L.boxY - 0.09 * S, 0], 0.018 * S, matHardware, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('ws_power_conduit', [boxX, L.boxY - 0.14 * S, 0], [boxX, L.plinthH - 0.02 * S, 0], 0.016 * S, matHardware, { embed: 0.02 * S, parent: animGroup });

    // 5. 360-Degree Rotating Wind Vane & 5-Band Striped Windsock (turret_yaw_pivot)
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'wind_vane_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 1.2, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const swivelGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rMastTop * 1.48, -0.14 * S],
        [L.rMastTop * 1.56, -0.10 * S], [L.rMastTop * 1.56, 0.10 * S],
        [L.rMastTop * 1.42, 0.14 * S], [0, 0.14 * S]
    ], 16);
    const swivelHub = markNamedPart(makeMesh('ws_swivel_housing', swivelGeo, matSwivel));
    yawPivot.add(swivelHub);
    swivelGeo.dispose();

    // Aerodynamic counterweight bullet facing -Z (balances the sock visually and physically)
    const cwGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.062 * S, 0.06 * S],
        [0.048 * S, 0.16 * S], [0.016 * S, 0.22 * S], [0, 0.23 * S]
    ], 12);
    cwGeo.rotateX(-Math.PI * 0.5);
    const counterweight = makeMesh('ws_vane_counterweight', cwGeo, matMastStripe);
    counterweight.position.set(0, 0, -L.rMastTop * 1.35);
    yawPivot.add(counterweight);
    cwGeo.dispose();

    // Rigid stainless throat hoop & 4 support struts from swivel hub
    const throatHoopGeo = new THREE.TorusGeometry(L.rThroat, 0.014 * S, 8, 24);
    const throatHoop = markNamedPart(makeMesh('ws_throat_hoop', throatHoopGeo, matSwivel));
    throatHoop.position.set(0, 0, L.throatZ);
    yawPivot.add(throatHoop);
    throatHoopGeo.dispose();

    const strutAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < 4; i++) {
        const a = strutAngles[i];
        const pHub = [Math.cos(a) * L.rMastTop * 1.1, Math.sin(a) * 0.07 * S, 0.02 * S];
        const pRing = [Math.cos(a) * L.rThroat, Math.sin(a) * L.rThroat, L.throatZ];
        makeStrutBetween(`ws_throat_strut_${i + 1}`, pHub, pRing, 0.011 * S, matSwivel, { embed: 0.014 * S, parent: yawPivot });
    }

    // 5-Band Striped Conical Windsock along wind-strength droop spline
    const droopRatio = (1.0 - L.windStrength) * 0.62 + 0.06;
    const evalSockPoint = (u) => {
        const z = L.throatZ + L.sockLen * (u * (1.0 - droopRatio * 0.28));
        const y = -L.sockLen * droopRatio * Math.pow(u, 1.55);
        const waveX = Math.sin(u * Math.PI * 2.0) * (0.028 * S * L.windStrength);
        return [waveX, y, z];
    };
    const evalSockRadius = (u) => {
        const baseR = L.rThroat * (1.0 - u) + L.rTail * u;
        const ripple = Math.sin(u * Math.PI * 5.0) * (0.008 * S * L.windStrength);
        return baseR + ripple;
    };

    const bandCount = 5;
    for (let b = 0; b < bandCount; b++) {
        const u0 = b / bandCount;
        const u1 = (b + 1) / bandCount;
        const pts = [];
        const radii = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const u = u0 + (u1 - u0) * (k / steps);
            pts.push(evalSockPoint(u));
            radii.push(evalSockRadius(u));
        }
        const bandGeo = makeTaperedTube(pts, radii, 8, 18, { openEnded: true, capEnds: false });
        const bandMat = b % 2 === 0 ? matSockPrimary : matSockWhite;
        const bandMesh = markNamedPart(makeMesh(`ws_sock_band_${b + 1}`, bandGeo, bandMat));
        bandMesh.receiveShadow = false;
        yawPivot.add(bandMesh);
        bandGeo.dispose();

        // Stitched seam reinforcement ring at band junctions & tail hem
        const seamU = u1;
        const pSeam = evalSockPoint(seamU);
        const pPrev = evalSockPoint(Math.max(0, seamU - 0.03));
        const dir = new THREE.Vector3(pSeam[0] - pPrev[0], pSeam[1] - pPrev[1], pSeam[2] - pPrev[2]).normalize();
        const rSeam = evalSockRadius(seamU);
        const seamGeo = new THREE.TorusGeometry(rSeam, 0.0085 * S, 6, 18);
        const seamRing = makeMesh(b === bandCount - 1 ? 'ws_sock_tail_hem' : `ws_sock_seam_${b + 1}`, seamGeo, matDark);
        seamRing.position.set(pSeam[0], pSeam[1], pSeam[2]);
        seamRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
        yawPivot.add(seamRing);
        seamGeo.dispose();
    }

    // 6. Optional Overhead ICAO Floodlight Spider & Red Aviation Obstruction Beacon
    if (L.hasLightKit) {
        const extMastGeo = makeLatheProfile([
            [0, L.swivelY + 0.12 * S],
            [0.032 * S, L.swivelY + 0.12 * S],
            [0.028 * S, L.beaconY - 0.04 * S],
            [0, L.beaconY - 0.04 * S]
        ], 12);
        const extMast = markNamedPart(makeMesh('ws_light_extension_mast', extMastGeo, matHardware));
        animGroup.add(extMast);
        extMastGeo.dispose();

        const spiderHubGeo = makeLatheProfile([
            [0, -0.04 * S], [0.068 * S, -0.04 * S],
            [0.068 * S, 0.04 * S], [0, 0.04 * S]
        ], 12);
        const spiderHub = makeMesh('ws_flood_spider_hub', spiderHubGeo, matDark);
        spiderHub.position.set(0, L.lightArmY, 0);
        animGroup.add(spiderHub);
        spiderHubGeo.dispose();

        const hoodGeo = makeLatheProfile([
            [0, 0.06 * S], [0.042 * S, 0.055 * S],
            [0.088 * S, -0.045 * S], [0.072 * S, -0.055 * S], [0, -0.02 * S]
        ], 12);
        const bulbGeo = new THREE.SphereGeometry(0.052 * S, 10, 8);
        const armRadius = 0.44 * S;

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const ax = Math.sin(ang) * armRadius;
            const az = Math.cos(ang) * armRadius;
            makeStrutBetween(
                `ws_flood_arm_${i + 1}`,
                [0, L.lightArmY, 0],
                [ax, L.lightArmY + 0.04 * S, az],
                0.013 * S, matHardware, { embed: 0.018 * S, parent: animGroup }
            );
            const hood = makeMesh(`ws_flood_hood_${i + 1}`, hoodGeo, matDark);
            hood.position.set(ax, L.lightArmY + 0.02 * S, az);
            hood.lookAt(ax * 0.5, L.swivelY - 0.10 * S, az * 0.5);
            hood.rotateX(-Math.PI * 0.5);
            animGroup.add(hood);

            const bulb = makeMesh(`ws_flood_bulb_${i + 1}`, bulbGeo, matFloodBulb, false);
            bulb.position.set(ax, L.lightArmY - 0.015 * S, az);
            animGroup.add(bulb);
        }
        hoodGeo.dispose();
        bulbGeo.dispose();

        // Top Red Aviation Obstruction Beacon
        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [0.082 * S, 0], [0.082 * S, 0.045 * S],
            [0.064 * S, 0.07 * S], [0, 0.07 * S]
        ], 14);
        const beaconBase = markNamedPart(makeMesh('ws_beacon_base', beaconBaseGeo, matDark));
        beaconBase.position.set(0, L.beaconY - 0.06 * S, 0);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconCoreGeo = new THREE.SphereGeometry(L.rBeacon * 0.72, 12, 10);
        const beaconCore = markNamedPart(makeMesh('ws_beacon_core', beaconCoreGeo, matBeacon, false));
        beaconCore.position.set(0, L.beaconY + 0.055 * S, 0);
        animGroup.add(beaconCore);
        beaconCoreGeo.dispose();

        const domeGeo = makeLatheProfile([
            [L.rBeacon, 0], [L.rBeacon * 1.04, 0.05 * S],
            [L.rBeacon * 0.85, 0.11 * S], [L.rBeacon * 0.45, 0.145 * S], [0, 0.155 * S]
        ], 14);
        const beaconDome = makeMesh('ws_beacon_dome', domeGeo, matGlass, false);
        beaconDome.position.set(0, L.beaconY, 0);
        animGroup.add(beaconDome);
        domeGeo.dispose();

        const guardGeo = new THREE.TorusGeometry(L.rBeacon * 1.18, 0.008 * S, 6, 18, Math.PI);
        for (let g = 0; g < 2; g++) {
            const guard = makeMesh(`ws_beacon_guard_${g + 1}`, guardGeo, matHardware);
            guard.position.set(0, L.beaconY + 0.02 * S, 0);
            guard.rotation.y = g * Math.PI * 0.5;
            animGroup.add(guard);
        }
        guardGeo.dispose();
    } else {
        // Clean weatherproof top cap when unlit
        const capGeo = makeLatheProfile([
            [0, 0], [L.rMastTop * 1.28, 0], [L.rMastTop * 1.15, 0.05 * S], [0, 0.08 * S]
        ], 12);
        const cap = markNamedPart(makeMesh('ws_mast_top_cap', capGeo, matHardware));
        cap.position.set(0, L.swivelY + 0.13 * S, 0);
        animGroup.add(cap);
        capGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    const tailTip = evalSockPoint(1.0);
    addSocket('vfx_origin', yawPivot, [tailTip[0], tailTip[1], tailTip[2] + 0.06 * S], [0, 0, 0], { accepts: ['vfx_trail'] });
    addSocket('port_a', animGroup, [boxX, L.plinthH * 0.5, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPlinth, L.plinthH * 0.5, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, mast, junctionBox], { name: 'col_windsock_mast', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(yawPivot, { name: 'col_windsock_vane', type: 'box', parentNode: yawPivot, layer: 'mechanism' });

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