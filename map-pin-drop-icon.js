// Asset: map_pin_drop_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'map_pin_drop_icon',
    name: 'Map Pin Drop Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'map', 'pin', 'location', 'navigation', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_saas', options: ['coral_saas', 'cobalt_nav', 'emerald_eco'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pinThickness: { type: 'number', group: 'proportion', default: 0.22, min: 0.18, max: 0.30, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasMapPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coral SaaS Map Pin',
            values: { colorway: 'coral_saas', accentColor: '', pinThickness: 0.22, hasOrbitRing: true, hasMapPlinth: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Floating Drop Pin',
            values: { colorway: 'emerald_eco', accentColor: '', pinThickness: 0.18, hasOrbitRing: false, hasMapPlinth: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cobalt Navigator',
            values: { colorway: 'cobalt_nav', accentColor: '', pinThickness: 0.30, hasOrbitRing: true, hasMapPlinth: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night GPS Beacon',
            values: { colorway: 'cobalt_nav', accentColor: '#00E5FF', pinThickness: 0.22, hasOrbitRing: true, hasMapPlinth: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Coral Plinth Pin',
            values: { colorway: 'coral_saas', accentColor: '#FF9E2C', pinThickness: 0.26, hasOrbitRing: false, hasMapPlinth: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['compass_navigation_icon', 'radar_ping_badge', 'route_waypoint_flag', 'globe_location_widget'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_saas', 'cobalt_nav', 'emerald_eco'], 'coral_saas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pinThickness = clamp(options.pinThickness, 0.18, 0.30, 0.22);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasMapPlinth = options.hasMapPlinth !== undefined ? Boolean(options.hasMapPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pinThickness, hasOrbitRing, hasMapPlinth, nightMode, scale: S });

    const PALETTES = {
        coral_saas: { primary: '#E54858', metal: '#DCE4EC', plinth: '#252A34', deck: '#E8EDF2', park: '#56A846', road: '#3A414A', glow: '#FF9E2C' },
        cobalt_nav: { primary: '#2F6FD6', metal: '#D4A24C', plinth: '#222834', deck: '#E2E9F2', park: '#3B8C5A', road: '#323A46', glow: '#00E5FF' },
        emerald_eco: { primary: '#3B8C5A', metal: '#DCE4EC', plinth: '#242E2B', deck: '#EAF2EE', park: '#56A846', road: '#36423E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_saas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasMapPlinth ? 0.13 * S : 0;
    const deckH = hasMapPlinth ? 0.024 * S : 0;
    const padY0 = plinthH + deckH;
    const padH = 0.044 * S;
    const colletH = 0.055 * S;
    const pinBaseY = padY0 + padH + colletH - 0.028 * S;
    const headLocalY = 0.56 * S;
    const rPinOuter = 0.33 * S;
    const rPinHole = 0.155 * S;

    const L = strictLayout({
        S,
        plinthW: 0.82 * S,
        plinthH,
        plinthD: 0.72 * S,
        deckW: 0.74 * S,
        deckH,
        deckD: 0.64 * S,
        padY0,
        padH,
        rPad: 0.25 * S,
        rCollet: 0.068 * S,
        colletH,
        pinBaseY,
        headLocalY,
        headCenterY: pinBaseY + headLocalY,
        pinTopY: pinBaseY + headLocalY + rPinOuter,
        rPinOuter,
        rPinHole,
        pinD: pinThickness * S,
        rTip: 0.032 * S,
        rOrbit: 0.47 * S,
        rCore: 0.086 * S
    });

    const matPrimary = makeMat('mat_pin_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.26, metalness: 0.08,
        hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.12
    });
    const matMetal = makeMat('mat_pin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_pin_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matDeck = makeMat('mat_pin_map_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.72, metalness: 0.02
    });
    const matPark = makeMat('mat_pin_map_park', 'cloth_accent', {
        color: pal.park, roughness: 0.78, metalness: 0.02
    });
    const matRoad = makeMat('mat_pin_map_road', 'secondary_trim', {
        color: pal.road, roughness: 0.80, metalness: 0.04
    });
    const matGlass = makeMat('mat_pin_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_pin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_saas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pin_primary) matByName.mat_pin_primary.color.set(p.primary);
        if (matByName.mat_pin_metal) matByName.mat_pin_metal.color.set(p.metal);
        if (matByName.mat_pin_plinth) matByName.mat_pin_plinth.color.set(p.plinth);
        if (matByName.mat_pin_map_deck) matByName.mat_pin_map_deck.color.set(p.deck);
        if (matByName.mat_pin_map_park) matByName.mat_pin_map_park.color.set(p.park);
        if (matByName.mat_pin_map_road) matByName.mat_pin_map_road.color.set(p.road);
        if (matByName.mat_pin_glow) {
            matByName.mat_pin_glow.color.set(g);
            setDayEmissive(matByName.mat_pin_glow, g, 0.35);
            setNightEmissive(matByName.mat_pin_glow, g, 1.50);
        }
    });

    // 1. Optional Map-Tile Plinth & Front GPS Telemetry Plaque
    if (hasMapPlinth) {
        const plinthBase = markNamedPart(makeMesh(
            'map_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.040 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthBase.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthBase);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`map_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const mapDeck = markNamedPart(makeMesh(
            'map_plinth_deck',
            makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, roleProfile.smoothness),
            matDeck
        ));
        mapDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
        animGroup.add(mapDeck);

        const deckTopY = L.plinthH + L.deckH - 0.004 * S;
        const roadZ = makeMesh('map_road_ns', makeRoundedBox(0.068 * S, 0.012 * S, L.deckD * 0.90, 0.004 * S, 2, 2.4), matRoad);
        roadZ.position.set(-0.18 * S, deckTopY + 0.002 * S, 0);
        const roadX = makeMesh('map_road_ew', makeRoundedBox(L.deckW * 0.90, 0.014 * S, 0.062 * S, 0.004 * S, 2, 2.4), matRoad);
        roadX.position.set(0, deckTopY + 0.004 * S, 0.15 * S);
        const parkPatch = makeMesh('map_park_block', makeRoundedBox(0.22 * S, 0.013 * S, 0.18 * S, 0.012 * S, 2, 2.5), matPark);
        parkPatch.position.set(0.20 * S, deckTopY + 0.003 * S, -0.15 * S);
        animGroup.add(roadZ, roadX, parkPatch);

        for (const sx of [-1, 1]) {
            const bumper = makeMesh(
                `map_plinth_bumper_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.026 * S, 0.036 * S, L.plinthD * 0.62, 0.008 * S, 2, 2.5),
                matMetal
            );
            bumper.position.set(sx * (L.plinthW * 0.5 + 0.006 * S), L.plinthH * 0.5, 0);
            animGroup.add(bumper);
        }

        const plaqueHousing = markNamedPart(makeMesh(
            'map_plinth_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_pin_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(54, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('GPS // PIN-01', 96, h * 0.38, w - 120);
            ctx2d.fillStyle = '#9FB4CC';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('3.14N  101.69E', 96, h * 0.72, w - 120);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('map_plinth_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Drop Impact Pad, Concentric Ripples & Tip Collet
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad * 0.94, 0],
        [L.rPad, 0.012 * S],
        [L.rPad, L.padH - 0.012 * S],
        [L.rPad * 0.93, L.padH],
        [0, L.padH]
    ], lodSeg(24, 16));
    const dropPad = markNamedPart(makeMesh('pin_drop_pad', padGeo, matPlinth));
    dropPad.position.set(0, L.padY0 - 0.006 * S, 0);
    animGroup.add(dropPad);

    const rippleInnerGeo = new THREE.TorusGeometry(L.rPad * 0.54, 0.011 * S, 8, lodSeg(24, 16));
    const rippleInner = makeMesh('pin_ripple_inner', rippleInnerGeo, matGlow, false);
    rippleInner.rotation.x = Math.PI * 0.5;
    rippleInner.position.set(0, L.padY0 + L.padH - 0.002 * S, 0);
    animGroup.add(rippleInner);
    rippleInnerGeo.dispose();

    const rippleOuterGeo = new THREE.TorusGeometry(L.rPad * 0.84, 0.013 * S, 8, lodSeg(28, 18));
    const rippleOuter = makeMesh('pin_ripple_outer', rippleOuterGeo, matMetal);
    rippleOuter.rotation.x = Math.PI * 0.5;
    rippleOuter.position.set(0, L.padY0 + L.padH - 0.004 * S, 0);
    animGroup.add(rippleOuter);
    rippleOuterGeo.dispose();

    const tickGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.050 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5);
        const tick = makeMesh(`pin_compass_tick_${i}`, tickGeo, matMetal);
        tick.position.set(
            Math.sin(ang) * (L.rPad * 0.92),
            L.padY0 + L.padH * 0.55,
            Math.cos(ang) * (L.rPad * 0.92)
        );
        tick.rotation.y = ang;
        animGroup.add(tick);
    }
    tickGeo.dispose();

    const colletGeo = makeLatheProfile([
        [0, 0],
        [L.rCollet * 1.18, 0],
        [L.rCollet * 1.06, L.colletH * 0.48],
        [L.rCollet * 0.74, L.colletH],
        [0, L.colletH]
    ], lodSeg(20, 14));
    const dropCollet = markNamedPart(makeMesh('pin_drop_collet', colletGeo, matMetal));
    dropCollet.position.set(0, L.padY0 + L.padH - 0.010 * S, 0);
    animGroup.add(dropCollet);

    // 3. Primary Sculpted Teardrop Map Pin Shell (C1-Tangent Profile + Circular Bore)
    const dyTan = L.headLocalY - L.rTip;
    const drTan = L.rPinOuter - L.rTip;
    const tanAlpha = Math.asin(Math.min(0.95, drTan / dyTan));
    const pinOutline = [];
    const headArcSegs = lodSeg(28, 18);
    for (let i = 0; i <= headArcSegs; i++) {
        const a = -tanAlpha + (Math.PI + 2 * tanAlpha) * (i / headArcSegs);
        pinOutline.push([L.rPinOuter * Math.cos(a), L.headLocalY + L.rPinOuter * Math.sin(a)]);
    }
    const tipArcSegs = 8;
    for (let i = 1; i < tipArcSegs; i++) {
        const a = (Math.PI + tanAlpha) + (Math.PI - 2 * tanAlpha) * (i / tipArcSegs);
        pinOutline.push([L.rTip * Math.cos(a), L.rTip + L.rTip * Math.sin(a)]);
    }

    const pinHole = [];
    const holeSegs = lodSeg(24, 16);
    for (let i = 0; i < holeSegs; i++) {
        const a = -(i / holeSegs) * Math.PI * 2;
        pinHole.push([L.rPinHole * Math.cos(a), L.headLocalY + L.rPinHole * Math.sin(a)]);
    }

    const pinGeo = makeBeveledExtrude(pinOutline, L.pinD, 0.028 * S, {
        axis: 'z',
        bevelSegments: 3,
        smoothBevel: true,
        bevelHighlight: 0.12,
        holes: [pinHole]
    });
    const pinBody = markNamedPart(makeMesh('pin_body_shell', pinGeo, matPrimary));
    pinBody.position.set(0, L.pinBaseY, 0);
    animGroup.add(pinBody);

    // 4. Secondary Hardware: Tip Ferrule, Aperture Bezels, Inner Sleeve, Crown & Side Grips
    const tipCapGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0.012 * S],
        [0.072 * S, 0.095 * S],
        [0.048 * S, 0.115 * S],
        [0, 0.115 * S]
    ], lodSeg(18, 12));
    const tipCap = makeMesh('pin_tip_ferrule', tipCapGeo, matMetal);
    tipCap.position.set(0, L.pinBaseY - 0.008 * S, 0);
    animGroup.add(tipCap);

    const bezelGeo = new THREE.TorusGeometry(L.rPinHole + 0.016 * S, 0.022 * S, 10, lodSeg(28, 18));
    const bezelFront = markNamedPart(makeMesh('pin_aperture_bezel_f', bezelGeo, matMetal));
    bezelFront.position.set(0, L.headCenterY, L.pinD * 0.5 + 0.014 * S);
    const bezelBack = makeMesh('pin_aperture_bezel_b', bezelGeo, matMetal);
    bezelBack.position.set(0, L.headCenterY, -L.pinD * 0.5 - 0.014 * S);
    animGroup.add(bezelFront, bezelBack);
    bezelGeo.dispose();

    const sleeveOuter = [];
    const sleeveInner = [];
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        sleeveOuter.push([(L.rPinHole + 0.010 * S) * Math.cos(a), (L.rPinHole + 0.010 * S) * Math.sin(a)]);
        sleeveInner.push([(L.rPinHole - 0.010 * S) * Math.cos(-a), (L.rPinHole - 0.010 * S) * Math.sin(-a)]);
    }
    const sleeveGeo = makeBeveledExtrude(sleeveOuter, L.pinD * 0.94, 0.004 * S, {
        axis: 'z', bevelSegments: 1, holes: [sleeveInner]
    });
    const innerSleeve = makeMesh('pin_aperture_sleeve', sleeveGeo, matPlinth);
    innerSleeve.position.set(0, L.headCenterY, 0);
    animGroup.add(innerSleeve);

    const lensGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rPinHole * 0.92, -0.014 * S],
        [L.rPinHole * 0.96, 0],
        [L.rPinHole * 0.92, 0.014 * S],
        [0, 0.020 * S]
    ], lodSeg(20, 14));
    const acrylicLens = makeMesh('pin_aperture_lens', lensGeo, matGlass, false);
    acrylicLens.rotation.x = Math.PI * 0.5;
    acrylicLens.position.set(0, L.headCenterY, L.pinD * 0.24);
    animGroup.add(acrylicLens);

    const crownCrest = markNamedPart(makeMesh(
        'pin_crown_crest',
        makeRoundedBox(0.14 * S, 0.048 * S, L.pinD * 0.62, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    crownCrest.position.set(0, L.pinTopY + 0.010 * S, 0);
    const browLed = makeMesh(
        'pin_front_brow_led',
        makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4),
        matGlow,
        false
    );
    browLed.position.set(0, L.headCenterY + L.rPinOuter * 0.72, L.pinD * 0.5 + 0.018 * S);
    animGroup.add(crownCrest, browLed);

    const sideGripGeo = makeRoundedBox(0.040 * S, 0.16 * S, L.pinD * 0.52, 0.012 * S, 2, roleProfile.smoothness);
    const rivetGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const grip = makeMesh(`pin_side_grip_${sx > 0 ? 'l' : 'r'}`, sideGripGeo, matMetal);
        grip.position.set(sx * (L.rPinOuter + 0.010 * S), L.headCenterY, 0);
        animGroup.add(grip);

        const rivetF = makeMesh(`pin_front_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        rivetF.position.set(sx * (L.rPinOuter * 0.72), L.headCenterY - L.rPinOuter * 0.42, L.pinD * 0.5 + 0.014 * S);
        const rivetB = makeMesh(`pin_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        rivetB.position.set(sx * (L.rPinOuter * 0.72), L.headCenterY - L.rPinOuter * 0.42, -L.pinD * 0.5 - 0.014 * S);
        animGroup.add(rivetF, rivetB);
    }
    sideGripGeo.dispose();
    rivetGeo.dispose();

    // 5. Rear Mechanical Spine & Unobstructed Circular Telemetry Badge (Back 3/4 Polish)
    const rearSpine = markNamedPart(makeMesh(
        'pin_rear_spine_vent',
        makeRecessedPanel(0.16 * S, 0.22 * S, 0.044 * S, 0.022 * S, 0.020 * S, 0.006 * S),
        matPlinth
    ));
    rearSpine.rotation.y = Math.PI;
    rearSpine.position.set(0, L.pinBaseY + 0.23 * S, -L.pinD * 0.5 - 0.008 * S);
    animGroup.add(rearSpine);

    const rearDiscPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        rearDiscPts.push([0.072 * S * Math.cos(a), 0.072 * S * Math.sin(a)]);
    }
    const rearBadge = makeMesh('pin_rear_badge_housing', makeBeveledExtrude(rearDiscPts, 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }), matMetal);
    rearBadge.position.set(0, L.headCenterY + L.rPinOuter * 0.72, -L.pinD * 0.5 - 0.008 * S);
    animGroup.add(rearBadge);

    const matRearDial = makeCanvasDecal('mat_pin_rear_dial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('N', w * 0.5, h * 0.52, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pin_rear_dial_face', rearBadge, matRearDial, [0.116 * S, 0.116 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Floating Compass Energy Core (core_pivot with idleMotion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'pin_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    );
    const coreGimbalGeo = new THREE.TorusGeometry(L.rCore * 1.24, 0.011 * S, 8, lodSeg(20, 14));
    const coreGimbal = makeMesh('pin_core_gimbal', coreGimbalGeo, matMetal);
    coreGimbalGeo.dispose();

    const needleGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0.006 * S],
        [0, 0.052 * S]
    ], 8);
    const needleN = makeMesh('pin_core_needle_n', needleGeo, matMetal);
    needleN.position.set(0, L.rCore * 0.82, 0);
    const needleS = makeMesh('pin_core_needle_s', needleGeo, matMetal);
    needleS.rotation.z = Math.PI;
    needleS.position.set(0, -L.rCore * 0.82, 0);
    corePivot.add(coreGem, coreGimbal, needleN, needleS);

    // 7. Optional Orbiting GPS Radar Ring (ring_1_pivot with zeroed rest pose + offset tilt)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.headCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTiltOffset = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', [0.38, 0, 0.22]);

        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 10, lodSeg(32, 20));
        const orbitMesh = makeMesh('pin_orbit_ring', orbitGeo, matMetal);
        orbitMesh.rotation.x = Math.PI * 0.5;
        ringTiltOffset.add(orbitMesh);
        orbitGeo.dispose();

        const satOrbGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
        const satCollarGeo = new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, 16);
        for (const [idx, sx] of [-1, 1].entries()) {
            const orb = makeMesh(`pin_orbit_beacon_${idx + 1}`, satOrbGeo, matGlow, false);
            orb.position.set(sx * L.rOrbit, 0, 0);
            const collar = makeMesh(`pin_orbit_collar_${idx + 1}`, satCollarGeo, matMetal);
            collar.position.set(sx * L.rOrbit, 0, 0);
            collar.rotation.y = Math.PI * 0.5;
            ringTiltOffset.add(orb, collar);
        }
        satOrbGeo.dispose();
        satCollarGeo.dispose();
    }

    // 8. Standard Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.pinTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_map_pin_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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