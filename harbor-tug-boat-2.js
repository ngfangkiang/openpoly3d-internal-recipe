// Asset: harbor_tug_boat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Blueprint: Muscular stylized harbor tugboat with two-tone lofted hull, open-pillar 3-sided glazed wheelhouse,
// articulated bronze propeller + Kort nozzle, stern rudder, rotating radar mast, tire fenders, and optional bridge fire monitor.

export const meta = {
    id: 'harbor_tug_boat',
    name: 'Harbor Tug Boat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'maritime_vessel', 'rotary_propulsion', 'fire_monitor'],
    sceneTags: ['boat', 'ship', 'tugboat', 'harbor', 'port', 'maritime', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'harbor_amber', 'coast_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasFireMonitor: { type: 'boolean', group: 'structure', default: true },
        rudderAngle: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Harbor Tug', values: { colorway: 'classic_crimson', accentColor: '', hullLength: 5.4, hasFireMonitor: true, rudderAngle: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dock Pusher', values: { colorway: 'harbor_amber', accentColor: '', hullLength: 4.8, hasFireMonitor: false, rudderAngle: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Escort Tug', values: { colorway: 'classic_crimson', accentColor: '', hullLength: 6.2, hasFireMonitor: true, rudderAngle: 0.5, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Harbor Patrol', values: { colorway: 'coast_navy', accentColor: '#FF9E2C', hullLength: 5.6, hasFireMonitor: true, rudderAngle: -0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Utility Tug', values: { colorway: 'harbor_amber', accentColor: '#00E5FF', hullLength: 5.2, hasFireMonitor: false, rudderAngle: 0.75, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['port_gantry_crane', 'harbor_cargo_container', 'harbor_navigation_buoy', 'dock_bollard_cleat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'harbor_amber', 'coast_navy'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.2, 5.4);
    const hasFireMonitor = options.hasFireMonitor !== undefined ? Boolean(options.hasFireMonitor) : true;
    const rudderAngle = clamp(options.rudderAngle, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFireMonitor, rudderAngle, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_crimson: { hull: '#B9343E', keel: '#5D2429', cabin: '#F3EFE6', stripe: '#F2B84B', funnel: '#27303D', deck: '#566471', beacon: '#FF9E2C' },
        harbor_amber: { hull: '#D67F28', keel: '#542A24', cabin: '#F4F1EA', stripe: '#2B3A4A', funnel: '#C93B4B', deck: '#4F5D6B', beacon: '#00E5FF' },
        coast_navy: { hull: '#264972', keel: '#63262A', cabin: '#EEF5FB', stripe: '#E85D4A', funnel: '#D4A24C', deck: '#465360', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        hullL: hullLength * S,
        halfL: hullLength * 0.5 * S,
        hullW: 2.38 * S,
        halfW: 1.19 * S,
        keelY: 0.06 * S,
        waterlineY: 0.56 * S,
        deckY: 1.10 * S,
        bulwarkTopY: 1.40 * S,
        deckhouseBotY: 1.08 * S,
        deckhouseTopY: 1.86 * S,
        deckhouseW: 1.56 * S,
        deckhouseL: 1.62 * S,
        deckhouseZ: 0.28 * S,
        wheelhouseW: 1.40 * S,
        wheelhouseL: 1.24 * S,
        wheelhouseZ: 0.42 * S,
        wheelhouseRoofY: 2.66 * S,
        funnelZ: -0.34 * S,
        funnelTopY: 3.16 * S,
        rFunnel: 0.25 * S,
        rProp: 0.24 * S,
        propY: 0.34 * S,
        propZ: -hullLength * 0.41 * S,
        rudderY: 0.36 * S,
        rudderZ: -hullLength * 0.465 * S,
        rTire: 0.22 * S,
        rPorthole: 0.115 * S,
        hasFireMonitor,
        rudderAngle
    });

    const matHull = makeMat('mat_tug_hull', 'primary_surface', { color: pal.hull, roughness: 0.30, metalness: 0.12, hdrClearcoat: 0.45, microKind: 'panel_lines' });
    const matKeel = makeMat('mat_tug_keel', 'primary_surface', { color: pal.keel, roughness: 0.52, metalness: 0.08, microKind: 'panel_lines' });
    const matCabin = makeMat('mat_tug_cabin', 'secondary_trim', { color: pal.cabin, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.35 });
    const matStripe = makeMat('mat_tug_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.36, metalness: 0.08 });
    const matFunnel = makeMat('mat_tug_funnel', 'secondary_trim', { color: pal.funnel, roughness: 0.46, metalness: 0.16 });
    const matDeck = makeMat('mat_tug_deck', 'stone_mineral', { color: pal.deck, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_tug_rubber', 'secondary_trim', { color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_tug_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_tug_iron', 'metal_hardware', { color: '#373F49', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_tug_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matRope = makeMat('mat_tug_rope', 'wood_natural', { color: '#C5A06A', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matBuoy = makeMat('mat_tug_buoy', 'cloth_accent', { color: '#E85334', roughness: 0.44, metalness: 0.04 });
    const matGlass = makeMat('mat_tug_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matBeacon = makeMat('mat_tug_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.25, nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPortLight = makeMat('mat_tug_port_light', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matStbdLight = makeMat('mat_tug_stbd_light', 'emissive_core', {
        color: '#28E070', roughness: 0.12, metalness: 0.05,
        emissive: '#28E070', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#28E070', dayEmissiveIntensity: 0.25, nightEmissive: '#28E070', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_tug_cabin_glow', 'emissive_core', {
        color: '#FFD99B', roughness: 0.20, metalness: 0.02,
        emissive: '#FFBE66', emissiveIntensity: nightMode ? 1.1 : 0.08,
        dayEmissive: '#FFBE66', dayEmissiveIntensity: 0.08, nightEmissive: '#FFBE66', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('decal_tug_nameplate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2530';
        ctx.beginPath();
        ctx.roundRect(14, 18, w - 28, h - 36, 18);
        ctx.fill();
        ctx.strokeStyle = '#F2B84B';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#F2B84B';
        ctx.fillRect(34, h - 42, w - 68, 8);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TITAN TUG-04', w * 0.5, h * 0.46, w - 72);
    }, { width: 512, height: 160, roughness: 0.35, metalness: 0.08 });

    const matHelmDecal = makeCanvasDecal('decal_tug_helm', (ctx, w, h) => {
        ctx.fillStyle = '#1A2029';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#0B2E26';
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.5, h * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#28E070';
        ctx.lineWidth = 4;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.5);
        ctx.lineTo(w * 0.28 + h * 0.24, h * 0.5 - h * 0.22);
        ctx.stroke();
        for (let i = 0; i < 3; i++) {
            const gx = w * (0.58 + i * 0.14);
            ctx.fillStyle = '#0F172A';
            ctx.beginPath();
            ctx.arc(gx, h * 0.42, h * 0.17, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.strokeStyle = '#FF9E2C';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(gx, h * 0.42);
            ctx.lineTo(gx + h * 0.10, h * 0.34);
            ctx.stroke();
        }
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PORT RADAR · RPM · HELM', w * 0.72, h * 0.78, w * 0.48);
    }, { width: 512, height: 220, transparent: false, roughness: 0.25, metalness: 0.05, dayEmissive: '#103528', dayEmissiveIntensity: 0.25, nightEmissive: '#28E070', nightEmissiveIntensity: 0.75 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tug_hull) matByName.mat_tug_hull.color.set(p.hull);
        if (matByName.mat_tug_keel) matByName.mat_tug_keel.color.set(p.keel);
        if (matByName.mat_tug_cabin) matByName.mat_tug_cabin.color.set(p.cabin);
        if (matByName.mat_tug_stripe) matByName.mat_tug_stripe.color.set(p.stripe);
        if (matByName.mat_tug_funnel) matByName.mat_tug_funnel.color.set(p.funnel);
        if (matByName.mat_tug_deck) matByName.mat_tug_deck.color.set(p.deck);
        if (matByName.mat_tug_beacon) {
            matByName.mat_tug_beacon.color.set(bx);
            setDayEmissive(matByName.mat_tug_beacon, bx, 0.25);
            setNightEmissive(matByName.mat_tug_beacon, bx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Primary Two-Tone Lofted Tugboat Hull (Watertight 9-point CCW profiles)
    const makeHullSlice = (wChine, wBeam, wSheer, botY, midY, topY) => [
        [0, botY],
        [wChine, botY + (midY - botY) * 0.35],
        [wBeam, midY],
        [wSheer, topY],
        [wSheer * 0.52, topY + 0.015 * S],
        [-wSheer * 0.52, topY + 0.015 * S],
        [-wSheer, topY],
        [-wBeam, midY],
        [-wChine, botY + (midY - botY) * 0.35]
    ];

    const zFrac = [-0.50, -0.44, -0.26, 0.0, 0.24, 0.40, 0.47, 0.50];
    const wFrac = [0.46, 0.80, 0.96, 1.00, 0.96, 0.78, 0.44, 0.14];
    const sheerLift = [0.02, 0.01, 0.0, 0.0, 0.03, 0.09, 0.14, 0.16];
    const keelLift = [0.22, 0.10, 0.0, 0.0, 0.0, 0.06, 0.18, 0.34];

    const lowerPath = zFrac.map(f => [0, 0, f * L.hullL]);
    const lowerStations = zFrac.map((_, i) => {
        const wf = wFrac[i];
        const bY = L.keelY + keelLift[i] * S;
        const tY = L.waterlineY + 0.02 * S;
        const mY = bY + (tY - bY) * 0.58;
        return { t: i / (zFrac.length - 1), profile: makeHullSlice(L.halfW * wf * 0.64, L.halfW * wf * 0.92, L.halfW * wf * 0.97, bY, mY, tY) };
    });
    const lowerHullGeo = makeLoftSurface(lowerPath, lowerStations, { tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    chassisPivot.add(markNamedPart(makeMesh('tug_lower_hull', lowerHullGeo, matKeel)));
    lowerHullGeo.dispose();

    const upperStations = zFrac.map((_, i) => {
        const wf = wFrac[i];
        const bY = L.waterlineY - 0.015 * S;
        const tY = L.deckY + sheerLift[i] * S;
        const mY = bY + (tY - bY) * 0.52;
        return { t: i / (zFrac.length - 1), profile: makeHullSlice(L.halfW * wf * 0.96, L.halfW * wf * 1.01, L.halfW * wf * 1.04, bY, mY, tY) };
    });
    const upperHullGeo = makeLoftSurface(lowerPath, upperStations, { tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const upperHullMesh = markNamedPart(makeMesh('tug_upper_hull', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    // Keel Skeg + Working Deck + Perimeter Bulwark Rail
    const skegMesh = makeMesh('hull_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, L.hullL * 0.62, 0.03 * S, 2, 2.4)), matKeel);
    skegMesh.position.set(0, L.keelY + 0.11 * S, -0.22 * S);
    chassisPivot.add(skegMesh);

    const deckPlan = [
        [-L.halfW * 0.44, -L.halfL * 0.96],
        [L.halfW * 0.44, -L.halfL * 0.96],
        [L.halfW * 0.88, -L.halfL * 0.72],
        [L.halfW * 0.94, 0.0],
        [L.halfW * 0.86, L.halfL * 0.56],
        [L.halfW * 0.52, L.halfL * 0.84],
        [0, L.halfL * 0.94],
        [-L.halfW * 0.52, L.halfL * 0.84],
        [-L.halfW * 0.86, L.halfL * 0.56],
        [-L.halfW * 0.94, 0.0],
        [-L.halfW * 0.88, -L.halfL * 0.72]
    ];
    const deckGeo = makeBeveledExtrude(deckPlan, 0.05 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.14 * S });
    const deckMesh = makeMesh('main_working_deck', deckGeo, matDeck);
    deckMesh.position.set(0, L.deckY + 0.01 * S, 0);
    chassisPivot.add(deckMesh);
    deckGeo.dispose();

    // Perimeter Bulwark Wall & Cap Rail (port & starboard + bow collar + stern lip)
    const railPtsL = [
        [0.44 * L.halfW, L.bulwarkTopY, -L.halfL * 0.95],
        [0.86 * L.halfW, L.bulwarkTopY, -L.halfL * 0.74],
        [0.98 * L.halfW, L.bulwarkTopY, -L.halfL * 0.20],
        [0.96 * L.halfW, L.bulwarkTopY + 0.05 * S, L.halfL * 0.36],
        [0.72 * L.halfW, L.bulwarkTopY + 0.12 * S, L.halfL * 0.76],
        [0.24 * L.halfW, L.bulwarkTopY + 0.16 * S, L.halfL * 0.95],
        [0, L.bulwarkTopY + 0.17 * S, L.halfL * 0.98]
    ];
    const railPtsR = railPtsL.map(([x, y, z]) => [-x, y, z]);
    const capGeoL = makeTaperedTube(railPtsL, 0.058 * S, 20, 8, { profile: 'd_trim', aspect: 1.2, normalHint: [0, 1, 0] });
    const capGeoR = makeTaperedTube(railPtsR, 0.058 * S, 20, 8, { profile: 'd_trim', aspect: 1.2, normalHint: [0, 1, 0] });
    chassisPivot.add(makeMesh('bulwark_cap_l', capGeoL, matCabin), makeMesh('bulwark_cap_r', capGeoR, matCabin));
    capGeoL.dispose();
    capGeoR.dispose();

    const rubPtsL = railPtsL.map(([x, y, z]) => [x * 1.06, y - 0.24 * S, z * 1.01]);
    const rubPtsR = rubPtsL.map(([x, y, z]) => [-x, y, z]);
    const rubGeoL = makeTaperedTube(rubPtsL, 0.068 * S, 20, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [1, 0, 0] });
    const rubGeoR = makeTaperedTube(rubPtsR, 0.068 * S, 20, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [-1, 0, 0] });
    chassisPivot.add(makeMesh('hull_rub_rail_l', rubGeoL, matRubber), makeMesh('hull_rub_rail_r', rubGeoR, matRubber));
    rubGeoL.dispose();
    rubGeoR.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < railPtsL.length - 1; i++) {
            const p0 = railPtsL[i];
            const p1 = railPtsL[i + 1];
            const mx = sgn * (p0[0] + p1[0]) * 0.5;
            const mz = (p0[2] + p1[2]) * 0.5;
            const my = (p0[1] + p1[1]) * 0.5;
            makeStrutBetween(`bulwark_stanchion_${tag}_${i}`, [mx * 0.96, L.deckY - 0.02 * S, mz], [mx, my - 0.01 * S, mz], 0.042 * S, matHull, { parent: chassisPivot });
        }
    }

    // Heavy Bow Pushing Fender & Side Tire Fenders
    const bowPad = makeMesh('bow_push_fender', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.56 * S, 0.34 * S, 0.09 * S, 2, 2.4)), matRubber);
    bowPad.position.set(0, L.deckY + 0.08 * S, L.halfL * 0.94);
    chassisPivot.add(bowPad);
    for (const dx of [-0.26, 0, 0.26]) {
        const rib = makeMesh(`bow_fender_rib_${dx === 0 ? 'c' : dx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.62 * S, 0.14 * S, 0.03 * S, 2, 2.5), matRubber);
        rib.position.set(dx * S, L.deckY + 0.08 * S, L.halfL * 0.99);
        chassisPivot.add(rib);
    }

    const tireProfile = [
        [0, -0.075 * S], [L.rTire * 0.44, -0.075 * S], [L.rTire * 0.44, -0.05 * S],
        [L.rTire * 0.88, -0.082 * S], [L.rTire, -0.045 * S], [L.rTire, 0.045 * S],
        [L.rTire * 0.88, 0.082 * S], [L.rTire * 0.44, 0.05 * S], [L.rTire * 0.44, 0.075 * S], [0, 0.075 * S]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 14);
    tireGeo.rotateZ(Math.PI * 0.5);
    const tireZs = [-L.halfL * 0.48, 0.0, L.halfL * 0.46];
    const tireXs = [L.halfW * 0.94, L.halfW * 1.03, L.halfW * 0.93];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        tireZs.forEach((tz, idx) => {
            const tx = sgn * (tireXs[idx] + 0.05 * S);
            const ty = L.deckY - 0.18 * S;
            const tire = makeMesh(`side_tire_fender_${tag}_${idx}`, tireGeo, matRubber);
            tire.position.set(tx, ty, tz);
            chassisPivot.add(tire);
            makeStrutBetween(`tire_chain_${tag}_${idx}`, [sgn * (tireXs[idx] - 0.04 * S), L.bulwarkTopY - 0.02 * S, tz], [tx, ty + L.rTire * 0.72, tz], 0.018 * S, matSteel, { parent: chassisPivot });
        });
    }
    tireGeo.dispose();

    // 2. Lower Deckhouse + Brass Portholes + Aft Watertight Door + Hull Nameplates
    const deckhouseH = L.deckhouseTopY - L.deckhouseBotY;
    const deckhouse = markNamedPart(makeMesh('tug_lower_deckhouse', bakeConvexEdgeHighlight(makeRoundedBox(L.deckhouseW, deckhouseH, L.deckhouseL, 0.07 * S, 2, 2.4)), matCabin));
    deckhouse.position.set(0, L.deckhouseBotY + deckhouseH * 0.5, L.deckhouseZ);
    chassisPivot.add(deckhouse);

    const dhStripe = makeMesh('deckhouse_trim_band', makeRoundedBox(L.deckhouseW + 0.028 * S, 0.11 * S, L.deckhouseL + 0.028 * S, 0.02 * S, 2, 2.6), matStripe);
    dhStripe.position.set(0, L.deckhouseTopY - 0.07 * S, L.deckhouseZ);
    chassisPivot.add(dhStripe);

    const portholeRingGeo = makeLatheProfile([[0, 0], [L.rPorthole * 1.24, 0], [L.rPorthole * 1.24, 0.032 * S], [L.rPorthole * 0.92, 0.042 * S], [L.rPorthole * 0.92, 0.014 * S], [0, 0.014 * S]], 12);
    const portholeGlassGeo = makeLatheProfile([[0, 0], [L.rPorthole * 0.90, 0], [L.rPorthole * 0.90, 0.024 * S], [0, 0.024 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, pz] of [L.deckhouseZ - 0.36 * S, L.deckhouseZ + 0.36 * S].entries()) {
            const px = sgn * (L.deckhouseW * 0.5 - 0.008 * S);
            const py = L.deckhouseBotY + deckhouseH * 0.56;
            const ring = makeMesh(`porthole_ring_${tag}_${idx}`, portholeRingGeo, matBrass);
            ring.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            ring.position.set(px, py, pz);
            const pane = makeMesh(`porthole_glass_${tag}_${idx}`, portholeGlassGeo, matCabinGlow, false);
            pane.rotation.z = ring.rotation.z;
            pane.position.set(px + sgn * 0.006 * S, py, pz);
            chassisPivot.add(ring, pane);
        }
        mountSurfaceDecal(`nameplate_${tag}`, deckhouse, matHullDecal, [0.84 * S, 0.26 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, offsetUV: [0, -0.18 * S], conformToSurface: 'auto'
        });
    }
    portholeRingGeo.dispose();
    portholeGlassGeo.dispose();

    const aftDoor = makeMesh('aft_watertight_door', makeRecessedPanel(0.56 * S, 0.66 * S, 0.08 * S, 0.055 * S, 0.036 * S, 0.012 * S), matDarkIron);
    aftDoor.rotation.y = Math.PI;
    aftDoor.position.set(-0.28 * S, L.deckhouseBotY + 0.35 * S, L.deckhouseZ - L.deckhouseL * 0.5 - 0.015 * S);
    const aftDoorHandle = makeMesh('aft_door_handle', makeRoundedBox(0.11 * S, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5), matBrass);
    aftDoorHandle.position.set(-0.10 * S, L.deckhouseBotY + 0.36 * S, L.deckhouseZ - L.deckhouseL * 0.5 - 0.058 * S);
    chassisPivot.add(aftDoor, aftDoorHandle);

    // 3. Open-Pillar 3-Sided Glazed Wheelhouse + Visible Bridge Interior
    const whH = L.wheelhouseRoofY - L.deckhouseTopY;
    const whSillH = 0.24 * S;
    const whSill = makeMesh('wheelhouse_lower_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.wheelhouseW, whSillH, L.wheelhouseL, 0.05 * S, 2, 2.4)), matCabin);
    whSill.position.set(0, L.deckhouseTopY + whSillH * 0.5 - 0.02 * S, L.wheelhouseZ);
    const whBackWall = makeMesh('wheelhouse_rear_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.wheelhouseW, whH, 0.14 * S, 0.04 * S, 2, 2.4)), matCabin);
    whBackWall.position.set(0, L.deckhouseTopY + whH * 0.5 - 0.02 * S, L.wheelhouseZ - L.wheelhouseL * 0.5 + 0.07 * S);
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.wheelhouseW + 0.18 * S, 0.11 * S, L.wheelhouseL + 0.22 * S, 0.035 * S, 2, 2.5)), matCabin));
    whRoof.position.set(0, L.wheelhouseRoofY + 0.035 * S, L.wheelhouseZ + 0.03 * S);
    const whVisor = makeMesh('wheelhouse_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.wheelhouseW + 0.16 * S, 0.045 * S, 0.26 * S, 0.015 * S, 2, 2.6)), matHull);
    whVisor.rotation.x = 0.22;
    whVisor.position.set(0, L.wheelhouseRoofY + 0.015 * S, L.wheelhouseZ + L.wheelhouseL * 0.5 + 0.16 * S);
    chassisPivot.add(whSill, whBackWall, whRoof, whVisor);

    const pillarBotY = L.deckhouseTopY + whSillH - 0.05 * S;
    const pillarTopY = L.wheelhouseRoofY + 0.02 * S;
    const whFrontZ = L.wheelhouseZ + L.wheelhouseL * 0.5 - 0.05 * S;
    const whRearZ = L.wheelhouseZ - L.wheelhouseL * 0.5 + 0.12 * S;
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.wheelhouseW * 0.5 - 0.05 * S);
        makeStrutBetween(`wh_front_pillar_${sgn > 0 ? 'l' : 'r'}`, [px, pillarBotY, whFrontZ], [px * 0.96, pillarTopY, whFrontZ - 0.06 * S], 0.042 * S, matCabin, { parent: chassisPivot });
        makeStrutBetween(`wh_mid_pillar_${sgn > 0 ? 'l' : 'r'}`, [px, pillarBotY, L.wheelhouseZ], [px * 0.96, pillarTopY, L.wheelhouseZ], 0.032 * S, matCabin, { parent: chassisPivot });
    }
    makeStrutBetween('wh_center_mullion', [0, pillarBotY, whFrontZ], [0, pillarTopY, whFrontZ - 0.06 * S], 0.028 * S, matDarkIron, { parent: chassisPivot });

    const glassH = pillarTopY - pillarBotY - 0.04 * S;
    const glassMidY = (pillarBotY + pillarTopY) * 0.5;
    const frontGlass = makeMesh('wh_windshield_glass', makeRoundedBox(L.wheelhouseW - 0.12 * S, glassH, 0.024 * S, 0.008 * S, 1, 2.8), matGlass, false);
    frontGlass.rotation.x = -0.10;
    frontGlass.position.set(0, glassMidY, whFrontZ - 0.025 * S);
    frontGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass);
    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`wh_side_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, glassH, L.wheelhouseL - 0.22 * S, 0.008 * S, 1, 2.8), matGlass, false);
        sideGlass.position.set(sgn * (L.wheelhouseW * 0.5 - 0.05 * S), glassMidY, (whFrontZ + whRearZ) * 0.5);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }

    // Bridge Interior: Helm Console, 512px Radar/Gauge Decal, Helm Wheel & Captain Chair
    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(0.96 * S, 0.34 * S, 0.34 * S, 0.03 * S, 2, 2.5), matDarkIron);
    helmConsole.position.set(0, L.deckhouseTopY + 0.16 * S, whFrontZ - 0.24 * S);
    chassisPivot.add(helmConsole);
    mountSurfaceDecal('bridge_helm_panel', helmConsole, matHelmDecal, [0.76 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0]
    });

    const helmWheelPivot = mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [0, L.deckhouseTopY + 0.36 * S, whFrontZ - 0.42 * S], {
        role: 'helm_steer', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const helmWheelOffset = makeOffsetGroup(helmWheelPivot, 'helm_wheel_offset', { rot: [0, 0, -L.rudderAngle * 1.2] });
    const helmRimGeo = new THREE.TorusGeometry(0.14 * S, 0.018 * S, 8, 16);
    helmWheelOffset.add(makeMesh('helm_wheel_rim', helmRimGeo, matBrass));
    helmRimGeo.dispose();
    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${k}`, [0, 0, 0], [Math.cos(ang) * 0.16 * S, Math.sin(ang) * 0.16 * S, 0], 0.012 * S, matBrass, { parent: helmWheelOffset, embed: 0.01 * S });
    }
    const captainChair = makeMesh('bridge_captain_chair', makeRoundedBox(0.36 * S, 0.34 * S, 0.34 * S, 0.04 * S, 2, 2.4), matDarkIron);
    captainChair.position.set(0, L.deckhouseTopY + 0.18 * S, L.wheelhouseZ - 0.24 * S);
    chassisPivot.add(captainChair);

    // 4. Signature Raked Tugboat Funnel Stack
    const funnelH = L.funnelTopY - L.deckhouseTopY + 0.10 * S;
    const funnelGroup = makeOffsetGroup(chassisPivot, 'funnel_raked_offset', { rot: [-0.11, 0, 0], pos: [0, L.deckhouseTopY - 0.06 * S, L.funnelZ] });
    const funnelBody = markNamedPart(makeMesh('tug_funnel_stack', bakeConvexEdgeHighlight(makeRoundedBox(L.rFunnel * 2.1, funnelH, L.rFunnel * 2.7, 0.14 * S, 2, 2.3, 0.84)), matFunnel));
    funnelBody.position.set(0, funnelH * 0.5, 0);
    const funnelBand = makeMesh('tug_funnel_band', makeRoundedBox(L.rFunnel * 2.06, 0.22 * S, L.rFunnel * 2.66, 0.12 * S, 2, 2.4), matStripe);
    funnelBand.position.set(0, funnelH * 0.64, 0);
    const funnelCap = makeMesh('tug_funnel_cap', makeRoundedBox(L.rFunnel * 1.92, 0.14 * S, L.rFunnel * 2.46, 0.10 * S, 2, 2.5), matDarkIron);
    funnelCap.position.set(0, funnelH + 0.03 * S, 0);
    funnelGroup.add(funnelBody, funnelBand, funnelCap);

    const exPipeGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.28 * S], [0.056 * S, 0.28 * S], [0.056 * S, 0.22 * S], [0, 0.22 * S]], 10);
    for (const sgn of [-1, 1]) {
        const ep = makeMesh(`funnel_exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, exPipeGeo, matSteel);
        ep.position.set(sgn * 0.095 * S, funnelH + 0.04 * S, -0.02 * S);
        funnelGroup.add(ep);
    }
    exPipeGeo.dispose();

    // 5. Tripod Mast, Rotating Radar Scanner, Navigation Sidelights & Asymmetric Hardware
    const mastZ = L.wheelhouseZ + 0.08 * S;
    const mastTopY = L.wheelhouseRoofY + 1.04 * S;
    makeStrutBetween('mast_main_pole', [0, L.wheelhouseRoofY + 0.02 * S, mastZ], [0, mastTopY, mastZ - 0.08 * S], [0.046 * S, 0.032 * S], matCabin, { parent: chassisPivot, embed: 0.03 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`mast_tripod_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.34 * S, L.wheelhouseRoofY + 0.02 * S, mastZ - 0.28 * S], [0, mastTopY - 0.24 * S, mastZ - 0.05 * S], 0.024 * S, matCabin, { parent: chassisPivot, embed: 0.03 * S });
    }
    makeStrutBetween('mast_yardarm', [-0.42 * S, mastTopY - 0.26 * S, mastZ - 0.05 * S], [0.42 * S, mastTopY - 0.26 * S, mastZ - 0.05 * S], 0.020 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastTopY - 0.06 * S, mastZ - 0.07 * S], {
        role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPed = makeMesh('radar_pedestal', makeRoundedBox(0.11 * S, 0.10 * S, 0.11 * S, 0.02 * S, 2, 2.5), matDarkIron);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.075 * S, 0.12 * S, 0.024 * S, 2, 2.4)), matCabin);
    radarBar.position.set(0, 0.065 * S, 0);
    radarPivot.add(radarPed, radarBar);

    const mastBeacon = makeMesh('mast_top_beacon', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.058 * S, 0.06 * S], [0.044 * S, 0.13 * S], [0, 0.145 * S]], 10), matBeacon, false);
    mastBeacon.position.set(0, mastTopY + 0.02 * S, mastZ - 0.08 * S);
    chassisPivot.add(mastBeacon);

    // Port (Red) & Starboard (Green) Navigation Sidelights + Hero Asymmetry (Starboard Lifebuoy + Port Air Horns)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const navBox = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.11 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.6), matDarkIron);
        navBox.position.set(sgn * (L.wheelhouseW * 0.5 + 0.06 * S), L.wheelhouseRoofY + 0.05 * S, L.wheelhouseZ + 0.24 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.065 * S, 0.075 * S, 0.045 * S, 0.015 * S, 1, 2.8), sgn > 0 ? matPortLight : matStbdLight, false);
        navLens.position.set(sgn * (L.wheelhouseW * 0.5 + 0.07 * S), L.wheelhouseRoofY + 0.05 * S, L.wheelhouseZ + 0.30 * S);
        chassisPivot.add(navBox, navLens);
    }

    const buoyGeo = new THREE.TorusGeometry(0.18 * S, 0.052 * S, 8, 16);
    const lifebuoy = makeMesh('starboard_lifebuoy', buoyGeo, matBuoy);
    lifebuoy.rotation.y = Math.PI * 0.5;
    lifebuoy.position.set(-(L.wheelhouseW * 0.5 + 0.055 * S), L.deckhouseTopY + 0.44 * S, L.wheelhouseZ - 0.18 * S);
    chassisPivot.add(lifebuoy);
    buoyGeo.dispose();

    const hornGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.14 * S], [0.068 * S, 0.24 * S], [0.056 * S, 0.24 * S], [0.02 * S, 0.15 * S], [0, 0.15 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    const airHorn = makeMesh('port_air_horn', hornGeo, matBrass);
    airHorn.position.set(0.36 * S, L.wheelhouseRoofY + 0.12 * S, L.wheelhouseZ + 0.32 * S);
    chassisPivot.add(airHorn);
    hornGeo.dispose();

    const searchlight = makeMesh('bridge_searchlight', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.088 * S, 0.12 * S], [0.088 * S, 0.17 * S], [0, 0.17 * S]], 12), matBrass);
    searchlight.rotation.x = Math.PI * 0.5;
    searchlight.position.set(-0.34 * S, L.wheelhouseRoofY + 0.17 * S, L.wheelhouseZ + 0.44 * S);
    const searchLens = makeMesh('bridge_searchlight_lens', makeRoundedBox(0.11 * S, 0.11 * S, 0.028 * S, 0.03 * S, 1, 2.8), matBeacon, false);
    searchLens.position.set(-0.34 * S, L.wheelhouseRoofY + 0.17 * S, L.wheelhouseZ + 0.61 * S);
    makeStrutBetween('searchlight_stalk', [-0.34 * S, L.wheelhouseRoofY + 0.06 * S, L.wheelhouseZ + 0.50 * S], [-0.34 * S, L.wheelhouseRoofY + 0.16 * S, L.wheelhouseZ + 0.50 * S], 0.024 * S, matDarkIron, { parent: chassisPivot });
    chassisPivot.add(searchlight, searchLens);

    // 6. Optional Bridge-Roof Firefighting Water Monitor Turret (Structure Knob)
    let recoilPivot = null;
    if (L.hasFireMonitor) {
        const monBaseX = 0.36 * S;
        const monBaseZ = L.wheelhouseZ + 0.44 * S;
        const monBaseY = L.wheelhouseRoofY + 0.08 * S;
        const monPed = makeMesh('fire_monitor_pedestal', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.16 * S], [0.075 * S, 0.18 * S], [0, 0.18 * S]], 12), matHull);
        monPed.position.set(monBaseX, monBaseY, monBaseZ);
        chassisPivot.add(monPed);

        const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [monBaseX, monBaseY + 0.17 * S, monBaseZ], {
            role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-140, 140] }
        }));
        const turretYoke = makeMesh('fire_monitor_yoke', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5), matBrass);
        turretYoke.position.set(0, 0.06 * S, 0);
        turretPivot.add(turretYoke);

        const barrelPitchPivot = mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, 0.11 * S, 0], {
            role: 'turret_pitch', axes: ['x'], limitsDeg: { x: [-45, 12] }
        });
        recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
            role: 'turret_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.06 * S, 0] }
        });
        const nozzleGeo = makeLatheProfile([[0, -0.08 * S], [0.062 * S, -0.08 * S], [0.056 * S, 0.16 * S], [0.042 * S, 0.34 * S], [0.052 * S, 0.38 * S], [0.032 * S, 0.38 * S], [0, 0.32 * S]], 12);
        nozzleGeo.rotateX(Math.PI * 0.5);
        recoilPivot.add(makeMesh('fire_monitor_nozzle', nozzleGeo, matBrass));
        nozzleGeo.dispose();
        addSocket('turret_muzzle', recoilPivot, [0, 0, 0.40 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    // 7. Aft Towing Winch, H-Bitt Bollard, Towing Arch & Foredeck Anchor Windlass
    const winchZ = -L.halfL * 0.42;
    const winchDrumGeo = makeLatheProfile([[0, -0.26 * S], [0.20 * S, -0.26 * S], [0.20 * S, 0.26 * S], [0, 0.26 * S]], 14);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = markNamedPart(makeMesh('aft_tow_winch_drum', winchDrumGeo, matRope));
    winchDrum.position.set(0, L.deckY + 0.26 * S, winchZ);
    chassisPivot.add(winchDrum);
    winchDrumGeo.dispose();
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`aft_winch_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.46 * S, 0.52 * S, 0.025 * S, 2, 2.5), matDarkIron);
        cheek.position.set(sgn * 0.30 * S, L.deckY + 0.23 * S, winchZ);
        chassisPivot.add(cheek);
    }

    const bittZ = -L.halfL * 0.68;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`aft_hbitt_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.22 * S, L.deckY - 0.02 * S, bittZ], [sgn * 0.22 * S, L.deckY + 0.46 * S, bittZ], 0.068 * S, matDarkIron, { parent: chassisPivot });
    }
    makeStrutBetween('aft_hbitt_crossbar', [-0.36 * S, L.deckY + 0.30 * S, bittZ], [0.36 * S, L.deckY + 0.30 * S, bittZ], 0.056 * S, matSteel, { parent: chassisPivot });

    const archPts = [
        [-L.halfW * 0.72, L.deckY + 0.02 * S, -L.halfL * 0.74],
        [-L.halfW * 0.66, L.deckY + 0.58 * S, -L.halfL * 0.74],
        [0, L.deckY + 0.66 * S, -L.halfL * 0.76],
        [L.halfW * 0.66, L.deckY + 0.58 * S, -L.halfL * 0.74],
        [L.halfW * 0.72, L.deckY + 0.02 * S, -L.halfL * 0.74]
    ];
    const towArchGeo = makeTaperedTube(archPts, 0.048 * S, 18, 8);
    chassisPivot.add(makeMesh('aft_towing_arch', towArchGeo, matSteel));
    towArchGeo.dispose();

    const foreZ = L.halfL * 0.64;
    const foreWindlass = makeMesh('foredeck_windlass', makeRoundedBox(0.56 * S, 0.24 * S, 0.34 * S, 0.03 * S, 2, 2.5), matDarkIron);
    foreWindlass.position.set(0, L.deckY + 0.16 * S, foreZ);
    chassisPivot.add(foreWindlass);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`bow_bollard_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.48 * S, L.deckY + 0.02 * S, foreZ - 0.06 * S], [sgn * 0.48 * S, L.deckY + 0.30 * S, foreZ - 0.06 * S], 0.055 * S, matBrass, { parent: chassisPivot });
    }

    // 8. Stern Propulsion: Kort Nozzle, Bronze 4-Blade Propeller & Articulated Rudder
    const nozzleGeo = makeLatheProfile([
        [L.rProp + 0.03 * S, -0.14 * S], [L.rProp + 0.08 * S, -0.12 * S], [L.rProp + 0.085 * S, 0.12 * S],
        [L.rProp + 0.035 * S, 0.14 * S], [L.rProp + 0.022 * S, 0.0], [L.rProp + 0.03 * S, -0.14 * S]
    ], 18);
    nozzleGeo.rotateX(Math.PI * 0.5);
    const kortNozzle = makeMesh('stern_kort_nozzle', nozzleGeo, matDarkIron);
    kortNozzle.position.set(0, L.propY, L.propZ);
    chassisPivot.add(kortNozzle);
    nozzleGeo.dispose();
    makeStrutBetween('nozzle_top_strut', [0, L.propY + L.rProp + 0.04 * S, L.propZ], [0, L.waterlineY + 0.04 * S, L.propZ], 0.045 * S, matKeel, { parent: chassisPivot, embed: 0.03 * S });
    makeStrutBetween('propeller_shaft', [0, L.propY, L.propZ + 0.45 * S], [0, L.propY, L.propZ - 0.04 * S], 0.038 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });

    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, L.propY, L.propZ], {
        role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, -0.11 * S], [0.058 * S, -0.06 * S], [0.068 * S, 0.05 * S], [0.052 * S, 0.09 * S], [0, 0.09 * S]], 12);
    propHubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', propHubGeo, matBrass));
    propHubGeo.dispose();
    const bladeGeo = makeRoundedBox(0.022 * S, L.rProp * 0.88, 0.11 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const bHolder = makeOffsetGroup(propPivot, `prop_blade_holder_${b}`, { rot: [0, 0, (b / 4) * Math.PI * 2] });
        const blade = makeMesh(`propeller_blade_${b}`, bladeGeo, matBrass);
        blade.position.set(0, L.rProp * 0.50, 0);
        blade.rotation.y = 0.42;
        bHolder.add(blade);
    }
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.rudderY, L.rudderZ], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, L.rudderAngle * 0.52, 0] });
    makeStrutBetween('rudder_stock', [0, 0, 0], [0, 0.36 * S, 0], 0.034 * S, matSteel, { parent: rudderOffset, embed: 0.03 * S });
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.42 * S, 0.32 * S, 0.022 * S, 2, 2.5)), matHull);
    rudderBlade.position.set(0, 0, -0.11 * S);
    rudderOffset.add(rudderBlade);

    // 9. Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckhouseTopY + 0.24 * S, L.wheelhouseZ - 0.18 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('tow_hook', chassisPivot, [0, L.deckY + 0.34 * S, bittZ - 0.08 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('vfx_exhaust', chassisPivot, [0, L.funnelTopY + 0.26 * S, L.funnelZ - 0.12 * S], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_trail'] });

    addCollider({
        name: 'col_tug_hull', type: 'box', parentNode: chassisPivot,
        center: [0, (L.keelY + L.bulwarkTopY) * 0.5, 0],
        halfExtents: [L.halfW * 1.04, (L.bulwarkTopY - L.keelY) * 0.5, L.halfL * 1.02],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tug_superstructure', type: 'box', parentNode: chassisPivot,
        center: [0, (L.deckhouseBotY + L.funnelTopY) * 0.5, L.deckhouseZ - 0.06 * S],
        halfExtents: [L.deckhouseW * 0.52, (L.funnelTopY - L.deckhouseBotY) * 0.5, L.deckhouseL * 0.56],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.hullL * 0.68).toFixed(4)),
            hullLength: Number(L.hullL.toFixed(4)),
            hullBeam: Number(L.hullW.toFixed(4))
        }
    });
}