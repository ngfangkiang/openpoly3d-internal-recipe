// Asset: harbor_tug_boat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky maritime harbor tugboat with lofted flared hull, bow push-knees, hanging tire fenders,
// open-pillar glazed wheelhouse, raked smokestack, articulated propeller/rudder/winch/radar & optional fire monitor.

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
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'watercraft', 'towing_winch', 'openable_doors'],
    sceneTags: ['port', 'harbor', 'boat', 'tugboat', 'maritime', 'ship', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'harbor_navy', 'rescue_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.2, step: 0.2 },
        hasFireMonitor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Harbor Tug', values: { colorway: 'classic_crimson', accentColor: '', hullLength: 5.4, hasFireMonitor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Port Launch', values: { colorway: 'harbor_navy', accentColor: '', hullLength: 4.8, hasFireMonitor: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Salvage Tug', values: { colorway: 'classic_crimson', accentColor: '', hullLength: 6.2, hasFireMonitor: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Patrol', values: { colorway: 'harbor_navy', accentColor: '#00E5FF', hullLength: 5.8, hasFireMonitor: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Utility Tug', values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', hullLength: 5.0, hasFireMonitor: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_gantry_crane', 'shipping_container_stack', 'port_lighthouse_beacon', 'harbor_pilot_launch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'harbor_navy', 'rescue_amber'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.2, 5.4);
    const hasFireMonitor = options.hasFireMonitor !== undefined ? Boolean(options.hasFireMonitor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFireMonitor, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_crimson: {
            hullLower: '#A62632', hullUpper: '#242B35', cabin: '#F2EDE2',
            deck: '#4A5F57', funnel: '#C93B4B', band: '#F2B705',
            wood: '#8C5E35', buoy: '#E85D2A', light: '#FF9E2C', reg: 'TUG-07'
        },
        harbor_navy: {
            hullLower: '#8E2A2A', hullUpper: '#1D3557', cabin: '#EEF5FB',
            deck: '#4F5A66', funnel: '#E07A22', band: '#F4D03F',
            wood: '#7E5430', buoy: '#E63946', light: '#00E5FF', reg: 'PORT-14'
        },
        rescue_amber: {
            hullLower: '#7A1F24', hullUpper: '#D45724', cabin: '#F7F4EB',
            deck: '#3F4B56', funnel: '#252D38', band: '#FFB703',
            wood: '#9C6B3F', buoy: '#F2F5F8', light: '#FF9E2C', reg: 'SAR-09'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const halfL = hullLength * 0.5 * S;
    const beam = 2.48 * S;
    const halfB = beam * 0.5;
    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL,
        beam,
        halfB,
        keelY: 0.14 * S,
        waterlineY: 0.56 * S,
        deckY: 1.04 * S,
        bulwarkTopY: 1.24 * S,
        dhFrontZ: halfL * 0.34,
        dhRearZ: -halfL * 0.40,
        dhHalfW: halfB * 0.64,
        dhTopY: 2.16 * S,
        whFrontZ: halfL * 0.30,
        whRearZ: -halfL * 0.16,
        whHalfW: halfB * 0.56,
        whApronH: 0.44 * S,
        whRoofY: 3.30 * S,
        funnelZ: -halfL * 0.28,
        funnelTopY: 3.84 * S,
        mastZ: halfL * 0.04,
        mastTopY: 4.52 * S,
        propZ: -halfL * 0.78,
        propY: 0.34 * S,
        rProp: 0.25 * S,
        rudderZ: -halfL * 0.90,
        winchZ: -halfL * 0.56,
        bittZ: -halfL * 0.74,
        rTire: 0.16 * S,
        rPorthole: 0.125 * S,
        rBuoy: 0.20 * S,
        rWinch: 0.16 * S,
        rBitt: 0.068 * S,
        hasFireMonitor
    });

    const matHullLower = makeMat('mat_tug_hull_lower', 'primary_surface', {
        color: pal.hullLower, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHullUpper = makeMat('mat_tug_hull_upper', 'primary_surface', {
        color: pal.hullUpper, roughness: 0.34, metalness: 0.16, hdrClearcoat: 0.45, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCabin = makeMat('mat_tug_cabin', 'primary_surface', {
        color: pal.cabin, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matDeck = makeMat('mat_tug_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.84, metalness: 0.04, microKind: 'panel_lines'
    });
    const matFunnel = makeMat('mat_tug_funnel', 'primary_surface', {
        color: pal.funnel, roughness: 0.38, metalness: 0.12
    });
    const matBand = makeMat('mat_tug_band', 'cloth_accent', {
        color: pal.band, roughness: 0.42, metalness: 0.08
    });
    const matRubber = makeMat('mat_tug_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRubberStatic = makeMat('mat_tug_rubber_static', 'secondary_trim', {
        color: '#22272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matDarkIron = makeMat('mat_tug_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84
    });
    const matSteel = makeMat('mat_tug_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_tug_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matWood = makeMat('mat_tug_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matRope = makeMat('mat_tug_rope', 'cloth_accent', {
        color: '#C7A97A', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBuoy = makeMat('mat_tug_buoy', 'cloth_accent', {
        color: pal.buoy, roughness: 0.46, metalness: 0.04
    });
    const matGlass = makeMat('mat_tug_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLightWarm = makeMat('mat_tug_light_warm', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_tug_nav_port', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.06,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.22, nightEmissive: '#FF3344', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_tug_nav_stbd', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.06,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.22, nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHullBadge = makeCanvasDecal('mat_tug_hull_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.band;
        ctx.fillRect(24, 18, w - 48, 12);
        ctx.fillRect(24, h - 30, w - 48, 12);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.reg, w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.05 });

    const matRadarScreen = makeCanvasDecal('mat_tug_radar_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#091A18';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.36;
        const cy = h * 0.5;
        const rMax = h * 0.4;
        ctx.strokeStyle = '#18C98D';
        ctx.lineWidth = 4;
        for (const f of [0.35, 0.68, 1.0]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rMax * f, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - rMax, cy); ctx.lineTo(cx + rMax, cy);
        ctx.moveTo(cx, cy - rMax); ctx.lineTo(cx, cy + rMax);
        ctx.stroke();
        ctx.fillStyle = 'rgba(46, 230, 140, 0.32)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, rMax, -0.9, -0.35);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFBE0B';
        ctx.beginPath();
        ctx.arc(cx + rMax * 0.42, cy - rMax * 0.28, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#9BF6D8';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HDG 042', w * 0.66, h * 0.30, w * 0.30);
        ctx.fillText('SPD 11K', w * 0.66, h * 0.52, w * 0.30);
        ctx.fillText('DPT 18M', w * 0.66, h * 0.74, w * 0.30);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.04,
        emissive: '#18C98D', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#18C98D', dayEmissiveIntensity: 0.35, nightEmissive: '#18C98D', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tug_hull_lower) matByName.mat_tug_hull_lower.color.set(p.hullLower);
        if (matByName.mat_tug_hull_upper) matByName.mat_tug_hull_upper.color.set(p.hullUpper);
        if (matByName.mat_tug_cabin) matByName.mat_tug_cabin.color.set(p.cabin);
        if (matByName.mat_tug_deck) matByName.mat_tug_deck.color.set(p.deck);
        if (matByName.mat_tug_funnel) matByName.mat_tug_funnel.color.set(p.funnel);
        if (matByName.mat_tug_band) matByName.mat_tug_band.color.set(p.band);
        if (matByName.mat_tug_wood) matByName.mat_tug_wood.color.set(p.wood);
        if (matByName.mat_tug_buoy) matByName.mat_tug_buoy.color.set(p.buoy);
        if (matByName.mat_tug_light_warm) {
            matByName.mat_tug_light_warm.color.set(lx);
            setDayEmissive(matByName.mat_tug_light_warm, lx, 0.28);
            setNightEmissive(matByName.mat_tug_light_warm, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const evalHullHalfW = (u) => {
        const clamped = Math.max(0, Math.min(1, u));
        if (clamped < 0.18) return L.halfB * (0.64 + 0.30 * Math.sin((clamped / 0.18) * Math.PI * 0.5));
        if (clamped > 0.72) {
            const k = (clamped - 0.72) / 0.28;
            return L.halfB * Math.max(0.24, Math.cos(k * Math.PI * 0.44));
        }
        return L.halfB * (0.94 + 0.06 * Math.sin(((clamped - 0.18) / 0.54) * Math.PI));
    };
    const evalSheerLift = (u) => {
        const bowLift = Math.pow(Math.max(0, (u - 0.55) / 0.45), 1.7) * 0.16 * S;
        const sternLift = Math.pow(Math.max(0, (0.25 - u) / 0.25), 1.8) * 0.04 * S;
        return bowLift + sternLift;
    };
    const makeHullSection = (wTop, wBilge, yBot, yMid, yTop) => [
        [0, yBot],
        [-wBilge, yBot + (yMid - yBot) * 0.35],
        [-wTop * 0.94, yMid],
        [-wTop, yTop],
        [wTop, yTop],
        [wTop * 0.94, yMid],
        [wBilge, yBot + (yMid - yBot) * 0.35]
    ];

    const uStops = [0.0, 0.10, 0.24, 0.48, 0.70, 0.86, 0.96, 1.0];
    const hullPath = uStops.map((u) => [0, 0, -L.halfL + u * L.length]);
    const lowerStations = uStops.map((u) => {
        const w = evalHullHalfW(u);
        const keelDrop = (u < 0.14 || u > 0.88) ? 0.08 * S : 0;
        const yBot = L.keelY + keelDrop;
        const yTop = L.waterlineY + evalSheerLift(u) * 0.25;
        return { t: u, profile: makeHullSection(w * 0.96, w * 0.62, yBot, (yBot + yTop) * 0.55, yTop) };
    });
    const upperStations = uStops.map((u) => {
        const w = evalHullHalfW(u);
        const sheer = evalSheerLift(u);
        const yBot = L.waterlineY - 0.025 * S + sheer * 0.25;
        const yTop = L.deckY + sheer;
        return { t: u, profile: makeHullSection(w * 1.02, w * 0.96, yBot, (yBot + yTop) * 0.5, yTop) };
    });

    const hullLowerGeo = makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: lodSeg(22, 12), radialSeg: 7, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullUpperGeo = makeLoftSurface(hullPath, upperStations, {
        tubularSeg: lodSeg(22, 12), radialSeg: 7, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullLowerMesh = markNamedPart(makeMesh('tug_hull_lower', hullLowerGeo, matHullLower));
    const hullUpperMesh = markNamedPart(makeMesh('tug_hull_upper', hullUpperGeo, matHullUpper));
    chassisPivot.add(hullLowerMesh, hullUpperMesh);
    hullLowerGeo.dispose();
    hullUpperGeo.dispose();

    const skegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, L.length * 0.72, 0.035 * S, 2, 2.4));
    const skegMesh = makeMesh('hull_keel_skeg', skegGeo, matHullLower);
    skegMesh.position.set(0, 0.14 * S, -L.halfL * 0.04);
    chassisPivot.add(skegMesh);
    skegGeo.dispose();

    const deckPlateGeo = makeRoundedBox(L.beam * 0.86, 0.06 * S, L.length * 0.84, 0.015 * S, 2, 2.5);
    const deckPlate = makeMesh('main_work_deck', deckPlateGeo, matDeck);
    deckPlate.position.set(0, L.deckY + 0.015 * S, -L.halfL * 0.02);
    chassisPivot.add(deckPlate);
    deckPlateGeo.dispose();

    const perimPts = [];
    const rubPts = [];
    const capPts = [];
    const nSide = 11;
    for (let i = 0; i <= nSide; i++) {
        const u = i / nSide;
        const z = -L.halfL + u * L.length;
        const w = evalHullHalfW(u);
        const ySheer = L.deckY + evalSheerLift(u);
        perimPts.push([w * 0.96, ySheer + 0.10 * S, z]);
        capPts.push([w * 0.97, ySheer + 0.21 * S, z]);
        rubPts.push([w * 1.03, ySheer - 0.09 * S, z]);
    }
    for (let i = nSide; i >= 0; i--) {
        const u = i / nSide;
        const z = -L.halfL + u * L.length;
        const w = evalHullHalfW(u);
        const ySheer = L.deckY + evalSheerLift(u);
        perimPts.push([-w * 0.96, ySheer + 0.10 * S, z]);
        capPts.push([-w * 0.97, ySheer + 0.21 * S, z]);
        rubPts.push([-w * 1.03, ySheer - 0.09 * S, z]);
    }
    const bulwarkGeo = makeTaperedTube(perimPts, 0.105 * S, lodSeg(34, 18), 6, { profile: 'rect', aspect: 1.65, closed: true, normalHint: [0, 1, 0] });
    const capRailGeo = makeTaperedTube(capPts, 0.052 * S, lodSeg(34, 18), 6, { profile: 'd_trim', aspect: 0.72, closed: true, normalHint: [0, 1, 0] });
    const rubRailGeo = makeTaperedTube(rubPts, 0.068 * S, lodSeg(34, 18), 8, { profile: 'round', closed: true, normalHint: [0, 1, 0] });
    chassisPivot.add(
        markNamedPart(makeMesh('hull_bulwark_wall', bulwarkGeo, matHullUpper)),
        makeMesh('hull_bulwark_cap', capRailGeo, matWood),
        markNamedPart(makeMesh('hull_rub_rail', rubRailGeo, matRubberStatic))
    );
    bulwarkGeo.dispose();
    capRailGeo.dispose();
    rubRailGeo.dispose();

    const bowFenderGeo = makeLatheProfile([
        [0, -0.34 * S], [0.22 * S, -0.34 * S], [0.26 * S, -0.24 * S], [0.26 * S, 0.24 * S], [0.22 * S, 0.34 * S], [0, 0.34 * S]
    ], lodSeg(14, 10));
    const bowFender = markNamedPart(makeMesh('bow_push_fender', bowFenderGeo, matRubberStatic));
    bowFender.position.set(0, L.deckY - 0.06 * S, L.halfL + 0.08 * S);
    chassisPivot.add(bowFender);
    bowFenderGeo.dispose();

    const pushKneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.54 * S, 0.26 * S, 0.03 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const knee = makeMesh(`bow_push_knee_${sgn > 0 ? 'l' : 'r'}`, pushKneeGeo, matRubberStatic);
        knee.position.set(sgn * 0.30 * S, L.deckY + 0.02 * S, L.halfL - 0.02 * S);
        knee.rotation.y = sgn * -0.22;
        chassisPivot.add(knee);
    }
    pushKneeGeo.dispose();

    const tireGeo = new THREE.TorusGeometry(L.rTire, 0.068 * S, 8, lodSeg(14, 10));
    tireGeo.rotateY(Math.PI * 0.5);
    const tireU = [0.28, 0.50, 0.72];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < tireU.length; i++) {
            const u = tireU[i];
            const zPos = -L.halfL + u * L.length;
            const xEdge = evalHullHalfW(u) * 1.04;
            const yRail = L.deckY + evalSheerLift(u) + 0.18 * S;
            const yTire = L.deckY - 0.24 * S;
            const tire = makeMesh(`side_tire_fender_${side}_${i + 1}`, tireGeo, matRubber);
            tire.position.set(sgn * (xEdge + 0.055 * S), yTire, zPos);
            chassisPivot.add(tire);
            makeStrutBetween(
                `tire_hanger_${side}_${i + 1}`,
                [sgn * (xEdge - 0.04 * S), yRail, zPos],
                [sgn * (xEdge + 0.05 * S), yTire + L.rTire * 0.75, zPos],
                0.018 * S, matRope, { embed: 0.025 * S, parent: chassisPivot }
            );
        }
    }
    tireGeo.dispose();

    const dhLen = L.dhFrontZ - L.dhRearZ;
    const dhCenterZ = (L.dhFrontZ + L.dhRearZ) * 0.5;
    const dhH = L.dhTopY - (L.deckY - 0.04 * S);
    const dhGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dhHalfW * 2, dhH, dhLen, 0.09 * S, 2, 2.5, 0.95));
    const deckhouseMesh = markNamedPart(makeMesh('tug_deckhouse_lower', dhGeo, matCabin));
    deckhouseMesh.position.set(0, L.deckY - 0.04 * S + dhH * 0.5, dhCenterZ);
    chassisPivot.add(deckhouseMesh);
    dhGeo.dispose();

    const dhTrimGeo = makeRoundedBox(L.dhHalfW * 2.02, 0.12 * S, dhLen + 0.03 * S, 0.025 * S, 2, 2.5);
    const dhBaseTrim = makeMesh('deckhouse_base_trim', dhTrimGeo, matHullUpper);
    dhBaseTrim.position.set(0, L.deckY + 0.06 * S, dhCenterZ);
    chassisPivot.add(dhBaseTrim);
    dhTrimGeo.dispose();

    const portholeRingGeo = makeLatheProfile([
        [L.rPorthole * 0.74, 0], [L.rPorthole, 0], [L.rPorthole, 0.045 * S], [L.rPorthole * 0.74, 0.045 * S], [L.rPorthole * 0.74, 0]
    ], lodSeg(14, 10));
    const portholeGlassGeo = makeLatheProfile([[0, 0], [L.rPorthole * 0.76, 0], [L.rPorthole * 0.76, 0.022 * S], [0, 0.022 * S]], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pOffsets = sgn > 0 ? [0.22, -0.14, -0.50] : [0.22, -0.50];
        for (let i = 0; i < pOffsets.length; i++) {
            const pz = dhCenterZ + pOffsets[i] * dhLen * 0.55;
            const px = sgn * (L.dhHalfW * 0.975);
            const py = L.deckY + 0.62 * S;
            const ring = makeMesh(`porthole_ring_${tag}_${i + 1}`, portholeRingGeo, matBrass);
            ring.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            ring.position.set(px, py, pz);
            const pane = makeMesh(`porthole_glass_${tag}_${i + 1}`, portholeGlassGeo, matGlass, false);
            pane.rotation.z = ring.rotation.z;
            pane.position.set(px + sgn * 0.01 * S, py, pz);
            chassisPivot.add(ring, pane);
        }
        const vent = makeMesh(`engine_vent_${tag}`, makeRecessedPanel(0.065 * S, 0.34 * S, 0.42 * S, 0.032 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matDarkIron);
        vent.position.set(sgn * (L.dhHalfW * 0.96), L.deckY + 0.56 * S, L.dhRearZ + 0.32 * S);
        chassisPivot.add(vent);
    }
    portholeRingGeo.dispose();
    portholeGlassGeo.dispose();

    const doorFrameZ = dhCenterZ - 0.08 * S;
    const doorW = 0.56 * S;
    const doorH = 0.92 * S;
    const doorAlcove = makeMesh('cabin_door_alcove_r', makeRecessedPanel(0.14 * S, doorH + 0.06 * S, doorW + 0.06 * S, 0.045 * S, 0.11 * S, 0.01 * S, { upAxis: '-x' }), matDarkIron);
    doorAlcove.position.set(-(L.dhHalfW * 0.94), L.deckY + 0.08 * S + doorH * 0.5, doorFrameZ);
    chassisPivot.add(doorAlcove);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', chassisPivot, [-(L.dhHalfW * 0.985), L.deckY + 0.08 * S + doorH * 0.5, doorFrameZ + doorW * 0.5], {
        role: 'cabin_door', axes: ['y'], limitsDeg: { y: [0, 85] }, defaultOpenRatio: openAmount
    }));
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, openAmount * 1.15, 0] });
    const doorLeaf = makeMesh('cabin_door_leaf_r', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, doorH, doorW, 0.014 * S, 2, 2.5)), matHullUpper);
    doorLeaf.position.set(-0.015 * S, 0, -doorW * 0.5);
    const doorHandle = makeMesh('cabin_door_handle_r', makeRoundedBox(0.05 * S, 0.045 * S, 0.11 * S, 0.01 * S, 1, 2.4), matBrass);
    doorHandle.position.set(-0.05 * S, -0.04 * S, -doorW + 0.10 * S);
    const doorWindow = makeMesh('cabin_door_window_r', makeRoundedBox(0.065 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.4), matGlass, false);
    doorWindow.position.set(-0.016 * S, 0.20 * S, -doorW * 0.5);
    doorROffset.add(doorLeaf, doorHandle, doorWindow);

    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.055 * S, 8, lodSeg(16, 12));
    buoyGeo.rotateY(Math.PI * 0.5);
    const lifebuoy = markNamedPart(makeMesh('port_lifebuoy_ring', buoyGeo, matBuoy));
    lifebuoy.position.set(L.dhHalfW + 0.045 * S, L.deckY + 0.62 * S, dhCenterZ + 0.02 * S);
    chassisPivot.add(lifebuoy);
    buoyGeo.dispose();
    const buoyStrapGeo = makeRoundedBox(0.125 * S, 0.055 * S, 0.055 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const band = makeMesh(`lifebuoy_band_${i + 1}`, buoyStrapGeo, matCabin);
        band.position.set(L.dhHalfW + 0.045 * S, L.deckY + 0.62 * S + Math.sin(ang) * L.rBuoy, dhCenterZ + 0.02 * S + Math.cos(ang) * L.rBuoy);
        chassisPivot.add(band);
    }
    buoyStrapGeo.dispose();

    const ladderX = -(L.dhHalfW + 0.07 * S);
    const ladderZ = L.dhFrontZ - 0.24 * S;
    for (const dz of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`bridge_ladder_rail_${dz > 0 ? 'f' : 'r'}`, [ladderX, L.deckY, ladderZ + dz], [ladderX, L.dhTopY + 0.14 * S, ladderZ + dz], 0.022 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
    }
    for (let r = 0; r < 5; r++) {
        const ry = L.deckY + (0.20 + r * 0.22) * S;
        makeStrutBetween(`bridge_ladder_rung_${r + 1}`, [ladderX, ry, ladderZ - 0.14 * S], [ladderX, ry, ladderZ + 0.14 * S], 0.015 * S, matSteel, { embed: 0.015 * S, parent: chassisPivot });
    }

    const whLen = L.whFrontZ - L.whRearZ;
    const whCenterZ = (L.whFrontZ + L.whRearZ) * 0.5;
    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.whHalfW * 2, L.whApronH, whLen, 0.055 * S, 2, 2.5));
    const whApron = markNamedPart(makeMesh('wheelhouse_apron', apronGeo, matCabin));
    whApron.position.set(0, L.dhTopY + L.whApronH * 0.5 - 0.03 * S, whCenterZ);
    chassisPivot.add(whApron);
    apronGeo.dispose();

    const whWindowBotY = L.dhTopY + L.whApronH - 0.04 * S;
    const whRoofThick = 0.13 * S;
    const whWindowTopY = L.whRoofY - whRoofThick * 0.5;
    const pillarCoords = [
        [L.whHalfW - 0.05 * S, L.whFrontZ - 0.05 * S],
        [-L.whHalfW + 0.05 * S, L.whFrontZ - 0.05 * S],
        [0, L.whFrontZ - 0.04 * S],
        [L.whHalfW - 0.05 * S, L.whRearZ + 0.05 * S],
        [-L.whHalfW + 0.05 * S, L.whRearZ + 0.05 * S],
        [L.whHalfW - 0.05 * S, whCenterZ],
        [-L.whHalfW + 0.05 * S, whCenterZ]
    ];
    for (let i = 0; i < pillarCoords.length; i++) {
        const [px, pz] = pillarCoords[i];
        const fwdRake = pz > whCenterZ ? 0.06 * S : 0;
        makeStrutBetween(
            `wheelhouse_pillar_${i + 1}`,
            [px, whWindowBotY - 0.03 * S, pz],
            [px * 0.96, whWindowTopY + 0.03 * S, pz + fwdRake],
            0.036 * S, matCabin, { embed: 0.025 * S, parent: chassisPivot }
        );
    }

    const whWinH = whWindowTopY - whWindowBotY;
    const whWinMidY = (whWindowBotY + whWindowTopY) * 0.5;
    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(L.whHalfW * 1.88, whWinH, 0.026 * S, 0.006 * S, 1, 2.4), matGlass, false);
    frontGlass.position.set(0, whWinMidY, L.whFrontZ - 0.025 * S);
    frontGlass.rotation.x = 0.08;
    frontGlass.userData.aoOccluder = false;
    const aftGlass = makeMesh('bridge_glass_aft', makeRoundedBox(L.whHalfW * 1.84, whWinH, 0.026 * S, 0.006 * S, 1, 2.4), matGlass, false);
    aftGlass.position.set(0, whWinMidY, L.whRearZ + 0.045 * S);
    aftGlass.userData.aoOccluder = false;
    chassisPivot.add(frontGlass, aftGlass);
    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`bridge_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, whWinH, whLen * 0.88, 0.006 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(sgn * (L.whHalfW - 0.045 * S), whWinMidY, whCenterZ);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }

    const helmGroup = makeGroup('bridge_interior_group');
    const helmConsole = makeMesh('helm_console_desk', makeRoundedBox(L.whHalfW * 1.48, 0.42 * S, 0.34 * S, 0.03 * S, 2, 2.4), matDarkIron);
    helmConsole.position.set(0, L.dhTopY + 0.32 * S, L.whFrontZ - 0.28 * S);
    helmConsole.userData.aoOccluder = false;
    helmGroup.add(helmConsole);
    mountSurfaceDecal('helm_radar_screen', helmConsole, matRadarScreen, [0.46 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.006 * S, offsetUV: [0, 0.02 * S], parent: helmGroup
    });

    const wheelRimGeo = new THREE.TorusGeometry(0.16 * S, 0.022 * S, 6, 14);
    const helmWheel = makeMesh('helm_ship_wheel', wheelRimGeo, matBrass);
    helmWheel.position.set(0, L.dhTopY + 0.62 * S, L.whFrontZ - 0.46 * S);
    helmWheel.rotation.x = -0.35;
    helmWheel.userData.aoOccluder = false;
    helmGroup.add(helmWheel);
    wheelRimGeo.dispose();

    const seatBase = makeMesh('captain_seat_base', makeRoundedBox(0.36 * S, 0.10 * S, 0.36 * S, 0.025 * S, 2, 2.4), matDarkIron);
    seatBase.position.set(0, L.dhTopY + 0.26 * S, whCenterZ - 0.16 * S);
    seatBase.userData.aoOccluder = false;
    const seatBack = makeMesh('captain_seat_back', makeRoundedBox(0.36 * S, 0.42 * S, 0.09 * S, 0.025 * S, 2, 2.4), matHullUpper);
    seatBack.position.set(0, L.dhTopY + 0.48 * S, whCenterZ - 0.31 * S);
    seatBack.userData.aoOccluder = false;
    helmGroup.add(seatBase, seatBack);
    chassisPivot.add(helmGroup);

    const whRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.whHalfW * 2.18, whRoofThick, whLen + 0.30 * S, 0.045 * S, 2, 2.5));
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', whRoofGeo, matCabin));
    whRoof.position.set(0, L.whRoofY, whCenterZ + 0.07 * S);
    chassisPivot.add(whRoof);
    whRoofGeo.dispose();

    const roofRimGeo = makeRoundedBox(L.whHalfW * 2.04, 0.065 * S, whLen + 0.18 * S, 0.02 * S, 2, 2.4);
    const roofRim = makeMesh('wheelhouse_roof_trim', roofRimGeo, matHullUpper);
    roofRim.position.set(0, L.whRoofY + whRoofThick * 0.5 + 0.02 * S, whCenterZ + 0.06 * S);
    chassisPivot.add(roofRim);
    roofRimGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'port' : 'stbd';
        const navBox = makeMesh(`nav_light_housing_${tag}`, makeRoundedBox(0.14 * S, 0.13 * S, 0.18 * S, 0.018 * S, 2, 2.4), matDarkIron);
        navBox.position.set(sgn * (L.whHalfW * 1.05), L.whRoofY + 0.06 * S, L.whFrontZ - 0.04 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.06 * S, 0.014 * S, 1, 2.4), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.whHalfW * 1.05), L.whRoofY + 0.06 * S, L.whFrontZ + 0.05 * S);
        chassisPivot.add(navBox, navLens);
    }

    const searchlightBase = makeMesh('bow_searchlight_base', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.045 * S, 0.12 * S], [0, 0.12 * S]], 10), matBrass);
    searchlightBase.position.set(-0.26 * S, L.whRoofY + whRoofThick * 0.5, L.whFrontZ + 0.08 * S);
    const searchlightDrum = makeLatheProfile([[0, -0.09 * S], [0.085 * S, -0.09 * S], [0.095 * S, 0.09 * S], [0, 0.09 * S]], 12);
    searchlightDrum.rotateX(Math.PI * 0.5);
    const searchlightBody = makeMesh('bow_searchlight_body', searchlightDrum, matDarkIron);
    searchlightBody.position.set(-0.26 * S, L.whRoofY + whRoofThick * 0.5 + 0.16 * S, L.whFrontZ + 0.10 * S);
    const searchlightLens = makeMesh('bow_searchlight_lens', makeRoundedBox(0.13 * S, 0.13 * S, 0.03 * S, 0.03 * S, 1, 2.4), matLightWarm, false);
    searchlightLens.position.set(-0.26 * S, L.whRoofY + whRoofThick * 0.5 + 0.16 * S, L.whFrontZ + 0.195 * S);
    chassisPivot.add(searchlightBase, searchlightBody, searchlightLens);
    searchlightDrum.dispose();

    const funnelGroup = makeGroup('tug_funnel_assembly');
    funnelGroup.position.set(0, L.dhTopY - 0.05 * S, L.funnelZ);
    funnelGroup.rotation.x = -0.14;
    const fH = L.funnelTopY - L.dhTopY;
    const funnelBodyGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.32 * S, fH * 0.65], [0.27 * S, fH], [0, fH]
    ], lodSeg(16, 12), [0.88, 1.0, 1.24]);
    const funnelBandGeo = makeLatheProfile([
        [0, fH * 0.58], [0.325 * S, fH * 0.58], [0.302 * S, fH * 0.78], [0, fH * 0.78]
    ], lodSeg(16, 12), [0.91, 1.0, 1.27]);
    const funnelCapGeo = makeLatheProfile([
        [0, fH - 0.02 * S], [0.295 * S, fH - 0.02 * S], [0.265 * S, fH + 0.16 * S], [0, fH + 0.16 * S]
    ], lodSeg(16, 12), [0.90, 1.0, 1.26]);
    funnelGroup.add(
        markNamedPart(makeMesh('tug_smokestack_body', funnelBodyGeo, matFunnel)),
        makeMesh('tug_smokestack_band', funnelBandGeo, matBand),
        makeMesh('tug_smokestack_cap', funnelCapGeo, matDarkIron)
    );
    funnelBodyGeo.dispose();
    funnelBandGeo.dispose();
    funnelCapGeo.dispose();

    const stackPipeGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.24 * S], [0, 0.24 * S]], 10);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, stackPipeGeo, matSteel);
        pipe.position.set(sgn * 0.11 * S, fH + 0.08 * S, -0.02 * S);
        funnelGroup.add(pipe);
    }
    stackPipeGeo.dispose();

    const whistleGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.22 * S], [0.025 * S, 0.26 * S], [0, 0.26 * S]], 10);
    const whistle = makeMesh('funnel_steam_whistle', whistleGeo, matBrass);
    whistle.position.set(-0.30 * S, fH * 0.54, 0.06 * S);
    funnelGroup.add(whistle);
    whistleGeo.dispose();
    chassisPivot.add(funnelGroup);

    const mastBaseY = L.whRoofY + whRoofThick * 0.5;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `mast_aframe_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.34 * S, mastBaseY - 0.02 * S, L.mastZ + 0.06 * S],
            [sgn * 0.08 * S, L.mastTopY - 0.18 * S, L.mastZ - 0.16 * S],
            [0.036 * S, 0.024 * S], matCabin, { embed: 0.03 * S, parent: chassisPivot }
        );
    }
    makeStrutBetween('mast_yardarm', [-0.46 * S, L.mastTopY - 0.42 * S, L.mastZ - 0.10 * S], [0.46 * S, L.mastTopY - 0.42 * S, L.mastZ - 0.10 * S], 0.020 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('vhf_whip_antenna', [0.40 * S, L.mastTopY - 0.42 * S, L.mastZ - 0.10 * S], [0.48 * S, L.mastTopY + 0.34 * S, L.mastZ - 0.18 * S], [0.014 * S, 0.006 * S], matSteel, { embed: 0.02 * S, parent: chassisPivot });

    const mastTopPlatform = makeMesh('mast_radar_platform', makeRoundedBox(0.32 * S, 0.06 * S, 0.26 * S, 0.015 * S, 1, 2.4), matDarkIron);
    mastTopPlatform.position.set(0, L.mastTopY - 0.18 * S, L.mastZ - 0.16 * S);
    const mastheadLamp = makeMesh('masthead_beacon_lamp', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.10 * S], [0, 0.12 * S]], 10), matLightWarm, false);
    mastheadLamp.position.set(0, L.mastTopY - 0.42 * S, L.mastZ + 0.02 * S);
    chassisPivot.add(mastTopPlatform, mastheadLamp);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY - 0.12 * S, L.mastZ - 0.16 * S], {
        role: 'radar_scanner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPed = makeMesh('radar_pedestal', makeLatheProfile([[0, -0.03 * S], [0.075 * S, -0.03 * S], [0.06 * S, 0.11 * S], [0, 0.11 * S]], 10), matCabin);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.075 * S, 0.11 * S, 0.02 * S, 2, 2.5)), matCabin);
    radarBar.position.set(0, 0.12 * S, 0);
    radarPivot.add(radarPed, radarBar);

    const winchBase = makeMesh('towing_winch_base', makeRoundedBox(0.96 * S, 0.10 * S, 0.58 * S, 0.02 * S, 2, 2.4), matDarkIron);
    winchBase.position.set(0, L.deckY + 0.05 * S, L.winchZ);
    chassisPivot.add(winchBase);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`winch_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.42 * S, 0.46 * S, 0.02 * S, 2, 2.4)), matDarkIron);
        cheek.position.set(sgn * 0.42 * S, L.deckY + 0.28 * S, L.winchZ);
        chassisPivot.add(cheek);
    }
    const winchPivot = markNamedPart(mountPivotAtLocal('winch_drum_pivot', chassisPivot, [0, L.deckY + 0.30 * S, L.winchZ], {
        role: 'winch_drum', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.36 * S], [L.rWinch * 1.28, -0.36 * S], [L.rWinch * 1.28, -0.31 * S], [L.rWinch, -0.31 * S],
        [L.rWinch, 0.31 * S], [L.rWinch * 1.28, 0.31 * S], [L.rWinch * 1.28, 0.36 * S], [0, 0.36 * S]
    ], lodSeg(14, 10));
    drumGeo.rotateZ(Math.PI * 0.5);
    const ropeCoilGeo = makeLatheProfile([
        [0, -0.28 * S], [L.rWinch * 1.14, -0.28 * S], [L.rWinch * 1.18, 0], [L.rWinch * 1.14, 0.28 * S], [0, 0.28 * S]
    ], lodSeg(14, 10));
    ropeCoilGeo.rotateZ(Math.PI * 0.5);
    winchPivot.add(makeMesh('winch_steel_drum', drumGeo, matSteel), makeMesh('winch_hawser_coil', ropeCoilGeo, matRope));
    drumGeo.dispose();
    ropeCoilGeo.dispose();

    const bittBase = makeMesh('aft_tow_bitt_base', makeRoundedBox(0.68 * S, 0.08 * S, 0.30 * S, 0.018 * S, 2, 2.4), matDarkIron);
    bittBase.position.set(0, L.deckY + 0.04 * S, L.bittZ);
    chassisPivot.add(bittBase);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`aft_bitt_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.22 * S, L.deckY + 0.04 * S, L.bittZ], [sgn * 0.22 * S, L.deckY + 0.46 * S, L.bittZ], L.rBitt, matDarkIron, { embed: 0.03 * S, parent: chassisPivot });
    }
    makeStrutBetween('aft_bitt_crossbar', [-0.36 * S, L.deckY + 0.32 * S, L.bittZ], [0.36 * S, L.deckY + 0.32 * S, L.bittZ], L.rBitt * 0.78, matBrass, { embed: 0.02 * S, parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bZ = L.halfL * 0.66;
        const bX = sgn * (L.halfB * 0.46);
        const bollard = makeMesh(`bow_bollard_${tag}`, makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.068 * S, 0.05 * S], [0.068 * S, 0.24 * S], [0.092 * S, 0.28 * S], [0, 0.28 * S]
        ], 10), matDarkIron);
        bollard.position.set(bX, L.deckY + 0.04 * S, bZ);
        chassisPivot.add(bollard);
    }

    const hawserCoil = makeMesh('foredeck_hawser_coil', new THREE.TorusGeometry(0.18 * S, 0.055 * S, 8, 14), matRope);
    hawserCoil.rotation.x = Math.PI * 0.5;
    hawserCoil.position.set(L.halfB * 0.44, L.deckY + 0.08 * S, L.dhFrontZ + 0.38 * S);
    chassisPivot.add(hawserCoil);

    makeStrutBetween('propeller_shaft', [0, L.propY + 0.06 * S, L.propZ + 0.46 * S], [0, L.propY, L.propZ - 0.04 * S], 0.042 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
    const propPivot = markNamedPart(mountPivotAtLocal('rotor_prop_pivot', chassisPivot, [0, L.propY, L.propZ], {
        role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 140, spinAxis: 'z' }
    }));
    const hubGeo = makeLatheProfile([[0, -0.09 * S], [0.055 * S, -0.06 * S], [0.072 * S, 0.07 * S], [0, 0.09 * S]], 10);
    hubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', hubGeo, matBrass));
    hubGeo.dispose();

    const bladePts = [[0.0, 0.02 * S], [0.065 * S, L.rProp * 0.55], [0.045 * S, L.rProp], [-0.045 * S, L.rProp], [-0.065 * S, L.rProp * 0.55]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
        const bladeHolder = makeGroup(`prop_blade_holder_${i + 1}`);
        bladeHolder.rotation.z = (i * Math.PI) * 0.5;
        const blade = makeMesh(`prop_blade_${i + 1}`, bladeGeo, matBrass);
        blade.rotation.y = 0.48;
        bladeHolder.add(blade);
        propPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    makeStrutBetween('rudder_stock_post', [0, L.propY + 0.24 * S, L.rudderZ], [0, L.waterlineY + 0.12 * S, L.rudderZ], 0.036 * S, matSteel, { embed: 0.04 * S, parent: chassisPivot });
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.propY + 0.06 * S, L.rudderZ], {
        role: 'boat_rudder', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.44 * S, 0.30 * S, 0.016 * S, 2, 2.4)), matHullLower);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderPivot.add(rudderBlade);

    let turretMuzzleHost = null;
    if (hasFireMonitor) {
        const monZ = L.whFrontZ - 0.14 * S;
        const monBaseY = L.whRoofY + whRoofThick * 0.5;
        const monPed = makeMesh('fire_monitor_pedestal', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.10 * S, 0.18 * S], [0, 0.18 * S]], 12), matFunnel);
        monPed.position.set(0.28 * S, monBaseY - 0.02 * S, monZ);
        chassisPivot.add(monPed);

        const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0.28 * S, monBaseY + 0.16 * S, monZ], {
            role: 'fire_monitor_yaw', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const turretOffset = makeOffsetGroup(turretPivot, 'turret_offset', { rot: [0, openAmount * 0.45, 0] });
        const swivelHead = makeMesh('fire_monitor_swivel', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.4), matBrass);
        swivelHead.position.set(0, 0.06 * S, 0);
        turretOffset.add(swivelHead);

        const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretOffset, [0, 0.11 * S, 0], {
            role: 'fire_monitor_pitch', axes: ['x'], limitsDeg: { x: [-45, 15] }
        }));
        const barrelOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_offset', { rot: [-0.18 - openAmount * 0.25, 0, 0] });
        const nozzleGeo = makeLatheProfile([
            [0, -0.06 * S], [0.058 * S, -0.06 * S], [0.052 * S, 0.22 * S], [0.034 * S, 0.34 * S], [0.044 * S, 0.38 * S], [0, 0.38 * S]
        ], 12);
        nozzleGeo.rotateX(Math.PI * 0.5);
        const nozzleMesh = makeMesh('fire_monitor_nozzle', nozzleGeo, matBrass);
        barrelOffset.add(nozzleMesh);
        nozzleGeo.dispose();
        turretMuzzleHost = barrelOffset;

        const hoseReel = makeMesh('foredeck_hose_reel', makeLatheProfile([
            [0, -0.14 * S], [0.16 * S, -0.14 * S], [0.16 * S, -0.10 * S], [0.13 * S, -0.10 * S],
            [0.13 * S, 0.10 * S], [0.16 * S, 0.10 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
        ], 12), matFunnel);
        hoseReel.rotation.z = Math.PI * 0.5;
        hoseReel.position.set(0.36 * S, L.deckY + 0.24 * S, L.dhFrontZ + 0.16 * S);
        chassisPivot.add(hoseReel);
    }

    mountSurfaceDecal('hull_reg_badge_l', hullUpperMesh, matHullBadge, [0.92 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.008 * S, offsetUV: [0.35 * S, 0.04 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('hull_reg_badge_r', hullUpperMesh, matHullBadge, [0.92 * S, 0.34 * S], {
        face: '-x', surfaceOffset: 0.008 * S, offsetUV: [-0.35 * S, 0.04 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    addSocket('driver_seat', chassisPivot, [0, L.dhTopY + 0.34 * S, whCenterZ - 0.16 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', propPivot, [0, 0, -0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.05 * S, -L.halfL * 0.84], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (turretMuzzleHost) {
        addSocket('turret_muzzle', turretMuzzleHost, [0, 0, 0.40 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }

    addCollider({
        name: 'col_tug_hull', type: 'box', parentNode: chassisPivot,
        center: [0, (L.keelY + L.bulwarkTopY) * 0.5, 0],
        halfExtents: [L.halfB * 1.04, (L.bulwarkTopY - L.keelY) * 0.52, L.halfL * 1.02],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tug_superstructure', type: 'box', parentNode: chassisPivot,
        center: [0, (L.deckY + L.whRoofY) * 0.5, dhCenterZ],
        halfExtents: [L.dhHalfW * 1.05, (L.whRoofY - L.deckY) * 0.5, dhLen * 0.54],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_tug_funnel_mast', type: 'box', parentNode: chassisPivot,
        center: [0, (L.whRoofY + L.mastTopY) * 0.5, (L.funnelZ + L.mastZ) * 0.5],
        halfExtents: [0.46 * S, (L.mastTopY - L.whRoofY) * 0.5, Math.abs(L.mastZ - L.funnelZ) * 0.65 + 0.35 * S],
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
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4)),
            deckHeight: Number(L.deckY.toFixed(4))
        }
    });
}