// Asset: passenger_jet_airliner | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Commercial twin-engine narrow-body passenger airliner with retractable tricycle landing gear,
// spinning high-bypass turbofans, articulated ailerons/rudder, optional sharklet winglets, and night cabin lighting.

export const meta = {
    id: 'passenger_jet_airliner',
    name: 'Commercial Passenger Airliner',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'retractable_landing_gear', 'passenger_cabin'],
    sceneTags: ['aircraft', 'airliner', 'passenger_plane', 'airport', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sky_express', options: ['sky_express', 'crimson_pacific', 'aurora_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 11.6, min: 9.8, max: 13.4, step: 0.6 },
        hasWinglets: { type: 'boolean', group: 'structure', default: true },
        gearDeployed: { type: 'number', group: 'state', default: 1.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sky Express (Gate Ready)', values: { colorway: 'sky_express', accentColor: '', fuselageLength: 11.6, hasWinglets: true, gearDeployed: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Regional Jet Compact', values: { colorway: 'crimson_pacific', accentColor: '', fuselageLength: 9.8, hasWinglets: false, gearDeployed: 1.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long-Haul Stretched', values: { colorway: 'aurora_gold', accentColor: '', fuselageLength: 13.4, hasWinglets: true, gearDeployed: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Cruise (Gear Stowed)', values: { colorway: 'sky_express', accentColor: '#00E5FF', fuselageLength: 11.6, hasWinglets: true, gearDeployed: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Wing Approach', values: { colorway: 'crimson_pacific', accentColor: '#FF9E2C', fuselageLength: 10.8, hasWinglets: false, gearDeployed: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_control_tower', 'airport_jetway_bridge', 'baggage_tractor_tug', 'runway_follow_me_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeBeveledExtrude,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addSocketArray,
        addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sky_express', 'crimson_pacific', 'aurora_gold'], 'sky_express');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 9.8, 13.4, 11.6);
    const hasWinglets = options.hasWinglets !== undefined ? Boolean(options.hasWinglets) : true;
    const gearDeployed = clamp(options.gearDeployed, 0.0, 1.0, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasWinglets, gearDeployed, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sky_express: { body: '#F4F8FC', belly: '#D8E2EC', livery: '#1E5BB8', stripe: '#00B4D8', trim: '#2A313C', code: 'SKY AIR', reg: 'OP-3D01' },
        crimson_pacific: { body: '#FBF7F4', belly: '#E4DCD6', livery: '#C93B4B', stripe: '#F4A261', trim: '#262A32', code: 'PACIFIC', reg: 'OP-772A' },
        aurora_gold: { body: '#F2F5F9', belly: '#CFD8E3', livery: '#1D3557', stripe: '#D4A24C', trim: '#232830', code: 'AURORA', reg: 'OP-908G' }
    };
    const pal = PALETTES[colorway] || PALETTES.sky_express;
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        len: fuselageLength * S,
        halfL: fuselageLength * 0.5 * S,
        rFus: 0.94 * S,
        fusY: 1.82 * S,
        wingSpan: fuselageLength * 0.94 * S,
        halfSpan: fuselageLength * 0.47 * S,
        wingRootY: 1.48 * S,
        wingRootZ: 0.55 * S,
        rWheelFront: 0.23 * S,
        rWheelMain: 0.29 * S,
        tireWFront: 0.13 * S,
        tireWMain: 0.17 * S,
        gearFrontZ: (fuselageLength * 0.5 - 1.55) * S,
        gearMainZ: -0.42 * S,
        gearMainX: 1.44 * S,
        engX: 2.08 * S,
        engY: 0.94 * S,
        engZ: 0.62 * S,
        rEng: 0.40 * S,
        engLen: 1.62 * S,
        rSpinner: 0.12 * S,
        tailFinH: 2.38 * S,
        tailFinZ: (-fuselageLength * 0.5 + 1.55) * S,
        hStabHalfSpan: 1.92 * S,
        hasWinglets,
        gearDeployed
    });

    const matBody = makeMat('mat_plane_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.10, hdrClearcoat: 0.85, microKind: 'panel_lines' });
    const matBelly = makeMat('mat_plane_belly', 'secondary_trim', { color: pal.belly, roughness: 0.30, metalness: 0.16, hdrClearcoat: 0.50, microKind: 'panel_lines' });
    const matLivery = makeMat('mat_plane_livery', 'primary_surface', { color: pal.livery, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.80 });
    const matStripe = makeMat('mat_plane_stripe', 'cloth_accent', { color: stripeHex, roughness: 0.26, metalness: 0.18, hdrClearcoat: 0.72 });
    const matTrim = makeMat('mat_plane_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave' });
    const matMetal = makeMat('mat_plane_metal', 'metal_hardware', { color: '#C4CFD9', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matDarkMetal = makeMat('mat_plane_dark_metal', 'metal_hardware', { color: '#4B535E', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matFan = makeMat('mat_plane_fan', 'metal_hardware', { color: '#39414C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_z' });
    const matSpinner = makeMat('mat_plane_spinner', 'secondary_trim', { color: '#222730', roughness: 0.36, metalness: 0.22, aoAxis: 'radial_z' });
    const matTire = makeMat('mat_plane_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_plane_rim', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_plane_glass', 'glass_clear', { color: '#6CB8E6', roughness: 0.08, metalness: 0.22, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false });
    const matCabinWin = makeMat('mat_plane_cabin_win', 'emissive_core', {
        color: '#253547', roughness: 0.12, metalness: 0.15,
        emissive: '#FFE099', emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: '#253547', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFE099', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matLandingLight = makeMat('mat_plane_landing_light', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNavRed = makeMat('mat_plane_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_plane_nav_green', 'emissive_core', {
        color: '#00E676', roughness: 0.12, metalness: 0.05,
        emissive: '#00E676', emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: '#00E676', dayEmissiveIntensity: 0.30,
        nightEmissive: '#00E676', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_plane_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.livery;
        ctx.fillRect(0, h * 0.52, w, h * 0.22);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(0, h * 0.74, w, h * 0.10);
        ctx.fillStyle = pal.livery;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(pal.code, w * 0.06, h * 0.42, w * 0.48);
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pal.reg, w * 0.94, h * 0.42, w * 0.30);
    }, { width: 512, height: 128, roughness: 0.24, metalness: 0.10 });

    const matTailDecal = makeCanvasDecal('mat_plane_tail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.78);
        ctx.lineTo(w * 0.56, h * 0.18);
        ctx.lineTo(w * 0.84, h * 0.18);
        ctx.lineTo(w * 0.48, h * 0.78);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.48, h * 0.82);
        ctx.lineTo(w * 0.74, h * 0.40);
        ctx.lineTo(w * 0.90, h * 0.40);
        ctx.lineTo(w * 0.64, h * 0.82);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sky_express;
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_plane_body) matByName.mat_plane_body.color.set(p.body);
        if (matByName.mat_plane_belly) matByName.mat_plane_belly.color.set(p.belly);
        if (matByName.mat_plane_livery) matByName.mat_plane_livery.color.set(p.livery);
        if (matByName.mat_plane_stripe) matByName.mat_plane_stripe.color.set(sx);
        if (matByName.mat_plane_cabin_win) {
            setDayEmissive(matByName.mat_plane_cabin_win, '#253547', 0.0);
            setNightEmissive(matByName.mat_plane_cabin_win, '#FFE099', 1.35);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 18], y: [-15, 15], z: [-25, 25] }
    }));

    const makeOvalSection = (rx, ry, yOff = 0) => {
        const pts = [];
        const n = 16;
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const yMod = s < 0 ? ry * 0.94 : ry * 1.04;
            pts.push([c * rx, s * yMod + yOff]);
        }
        return pts;
    };

    const fusPts = [
        [0, L.fusY + 0.34 * S, -L.halfL],
        [0, L.fusY + 0.16 * S, -L.halfL + 1.45 * S],
        [0, L.fusY, -L.halfL + 3.0 * S],
        [0, L.fusY, L.halfL - 2.4 * S],
        [0, L.fusY - 0.08 * S, L.halfL - 1.15 * S],
        [0, L.fusY - 0.24 * S, L.halfL - 0.38 * S],
        [0, L.fusY - 0.30 * S, L.halfL]
    ];
    const fusStations = [
        { t: 0.00, profile: makeOvalSection(0.14 * S, 0.16 * S) },
        { t: 0.14, profile: makeOvalSection(0.56 * S, 0.62 * S) },
        { t: 0.28, profile: makeOvalSection(L.rFus, L.rFus * 1.03) },
        { t: 0.78, profile: makeOvalSection(L.rFus, L.rFus * 1.03) },
        { t: 0.89, profile: makeOvalSection(L.rFus * 0.78, L.rFus * 0.82) },
        { t: 0.96, profile: makeOvalSection(0.36 * S, 0.38 * S) },
        { t: 1.00, profile: makeOvalSection(0.08 * S, 0.08 * S) }
    ];
    const fusGeo = makeLoftSurface(fusPts, fusStations, {
        tubularSeg: 32, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuselageMesh = markNamedPart(makeMesh('fuselage_body', fusGeo, matBody));
    fuselagePivot.add(fuselageMesh);
    fusGeo.dispose();

    const fairingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFus * 1.88, 0.56 * S, 3.45 * S, 0.22 * S, 2, 2.5));
    const bellyFairing = markNamedPart(makeMesh('wing_body_fairing', fairingGeo, matBelly));
    bellyFairing.position.set(0, L.fusY - L.rFus * 0.74, -0.05 * S);
    fuselagePivot.add(bellyFairing);
    fairingGeo.dispose();

    const cockpitZ = L.halfL - 1.32 * S;
    const cockpitY = L.fusY + 0.18 * S;
    const glareShield = makeMesh('cockpit_glare_shield', makeRoundedBox(0.86 * S, 0.16 * S, 0.44 * S, 0.03 * S, 1, 2.4), matTrim);
    glareShield.position.set(0, cockpitY - 0.06 * S, cockpitZ - 0.08 * S);
    fuselagePivot.add(glareShield);
    for (const sgn of [-1, 1]) {
        const seatBack = makeMesh(`cockpit_seat_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.32 * S, 0.10 * S, 0.03 * S, 1, 2.4), matTrim);
        seatBack.position.set(sgn * 0.24 * S, cockpitY + 0.02 * S, cockpitZ - 0.32 * S);
        fuselagePivot.add(seatBack);
    }

    const winPanes = [
        { x: 0.21, z: 0.26, ry: 0.26, rx: -0.44, w: 0.38 },
        { x: -0.21, z: 0.26, ry: -0.26, rx: -0.44, w: 0.38 },
        { x: 0.54, z: 0.04, ry: 0.82, rx: -0.30, w: 0.34 },
        { x: -0.54, z: 0.04, ry: -0.82, rx: -0.30, w: 0.34 },
        { x: 0.72, z: -0.26, ry: 1.24, rx: -0.14, w: 0.30 },
        { x: -0.72, z: -0.26, ry: -1.24, rx: -0.14, w: 0.30 }
    ];
    for (const [idx, p] of winPanes.entries()) {
        const paneFrame = makeMesh(`cockpit_frame_${idx}`, makeRoundedBox((p.w + 0.05) * S, 0.28 * S, 0.06 * S, 0.014 * S, 1, 2.4), matTrim);
        paneFrame.position.set(p.x * S, cockpitY + 0.06 * S, cockpitZ + p.z * S);
        paneFrame.rotation.set(p.rx, p.ry, 0, 'YXZ');
        const paneGlass = makeMesh(`cockpit_glass_${idx}`, makeRoundedBox(p.w * S, 0.21 * S, 0.03 * S, 0.010 * S, 1, 2.4), matGlass, false);
        paneGlass.position.set(p.x * S, cockpitY + 0.06 * S, cockpitZ + p.z * S + 0.018 * S);
        paneGlass.rotation.set(p.rx, p.ry, 0, 'YXZ');
        fuselagePivot.add(paneFrame, paneGlass);
    }

    const winCount = Math.max(7, Math.min(11, Math.round(fuselageLength * 0.76)));
    const winStartZ = L.halfL - 2.65 * S;
    const winEndZ = -L.halfL + 3.15 * S;
    const cabinWinGeo = makeRoundedBox(0.06 * S, 0.20 * S, 0.14 * S, 0.045 * S, 1, 2.5);
    const cabinTrimGeo = makeRoundedBox(0.05 * S, 0.24 * S, 0.18 * S, 0.05 * S, 1, 2.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < winCount; i++) {
            const t = i / (winCount - 1);
            const wz = winStartZ + (winEndZ - winStartZ) * t;
            const frame = makeMesh(`cabin_win_trim_${side}_${i}`, cabinTrimGeo, matTrim);
            frame.position.set(sgn * (L.rFus - 0.01 * S), L.fusY + 0.20 * S, wz);
            const win = makeMesh(`cabin_win_${side}_${i}`, cabinWinGeo, matCabinWin, false);
            win.position.set(sgn * (L.rFus + 0.004 * S), L.fusY + 0.20 * S, wz);
            fuselagePivot.add(frame, win);
        }
        mountSurfaceDecal(`fuselage_livery_${side}`, fuselageMesh, matLiveryDecal, [L.len * 0.56, 0.56 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
            offsetUV: [0, -0.06 * S], parent: fuselagePivot
        });
    }
    cabinWinGeo.dispose();
    cabinTrimGeo.dispose();

    const doorGeo = makeRecessedPanel(0.06 * S, 0.86 * S, 0.46 * S, 0.03 * S, 0.02 * S, 0.012 * S, { upAxis: '+x' });
    for (const [tag, dz] of [['fwd', L.halfL - 2.15 * S], ['aft', -L.halfL + 2.65 * S]]) {
        const door = makeMesh(`boarding_door_${tag}`, doorGeo, matBelly);
        door.position.set(L.rFus - 0.01 * S, L.fusY + 0.06 * S, dz);
        const latch = makeMesh(`door_latch_${tag}`, makeRoundedBox(0.03 * S, 0.08 * S, 0.12 * S, 0.008 * S, 1, 2.4), matMetal);
        latch.position.set(L.rFus + 0.025 * S, L.fusY + 0.08 * S, dz + 0.12 * S);
        fuselagePivot.add(door, latch);
    }
    doorGeo.dispose();

    const cargoDoor = makeMesh('starboard_cargo_hatch', makeRecessedPanel(0.06 * S, 0.48 * S, 0.72 * S, 0.03 * S, 0.02 * S, 0.012 * S, { upAxis: '-x' }), matBelly);
    cargoDoor.position.set(-L.rFus + 0.04 * S, L.fusY - 0.34 * S, L.halfL - 3.35 * S);
    fuselagePivot.add(cargoDoor);

    const antPts = [[0, 0], [0.24 * S, 0], [0.10 * S, 0.28 * S], [-0.04 * S, 0.28 * S]];
    const antGeo = makeBeveledExtrude(antPts, 0.028 * S, 0.006 * S, { axis: 'x' });
    for (const [idx, az] of [[-0.8 * S], [1.95 * S]].entries()) {
        const ant = makeMesh(`vhf_antenna_${idx}`, antGeo, matBody);
        ant.position.set(0.03 * S, L.fusY + L.rFus * 1.01, az);
        fuselagePivot.add(ant);
    }
    antGeo.dispose();

    const beaconTop = makeMesh('beacon_dorsal', makeRoundedBox(0.09 * S, 0.07 * S, 0.14 * S, 0.03 * S, 1, 2.4), matNavRed, false);
    beaconTop.position.set(0, L.fusY + L.rFus * 1.04, 0.42 * S);
    const beaconBelly = makeMesh('beacon_ventral', makeRoundedBox(0.08 * S, 0.06 * S, 0.12 * S, 0.025 * S, 1, 2.4), matNavRed, false);
    beaconBelly.position.set(0, L.fusY - L.rFus * 1.04, -0.95 * S);
    fuselagePivot.add(beaconTop, beaconBelly);

    if (hasWinglets) {
        const radome = makeMesh('satcom_radome', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 1.18 * S, 0.10 * S, 2, 2.5)), matBody);
        radome.position.set(0, L.fusY + L.rFus * 0.98, -1.65 * S);
        fuselagePivot.add(radome);
    }

    const apuGeo = makeLatheProfile([[0.15 * S, 0], [0.13 * S, 0.26 * S], [0.08 * S, 0.26 * S], [0.08 * S, 0.06 * S], [0, 0.06 * S]], 12);
    apuGeo.rotateX(-Math.PI * 0.5);
    const apuNozzle = makeMesh('apu_exhaust_cone', apuGeo, matDarkMetal);
    apuNozzle.position.set(0, L.fusY + 0.34 * S, -L.halfL + 0.02 * S);
    const tailStrobe = makeMesh('tail_strobe_light', makeRoundedBox(0.06 * S, 0.06 * S, 0.07 * S, 0.02 * S, 1, 2.4), matLandingLight, false);
    tailStrobe.position.set(0, L.fusY + 0.44 * S, -L.halfL - 0.18 * S);
    fuselagePivot.add(apuNozzle, tailStrobe);
    apuGeo.dispose();

    const wingTipZ = L.wingRootZ - 1.95 * S;
    const wingTipY = L.wingRootY + 0.42 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPts = [
            [sgn * (L.rFus * 0.72), L.wingRootY, L.wingRootZ],
            [sgn * (L.halfSpan * 0.52), L.wingRootY + 0.19 * S, L.wingRootZ - 0.92 * S],
            [sgn * L.halfSpan, wingTipY, wingTipZ]
        ];
        const wStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.28 * S, chord: 2.35 * S },
            { t: 0.5, profile: 'airfoil', thickness: 0.17 * S, chord: 1.48 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.09 * S, chord: 0.72 * S }
        ];
        const wingGeo = makeLoftSurface(wPts, wStations, {
            tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side
        });
        fuselagePivot.add(markNamedPart(makeMesh(`main_wing_${side}`, wingGeo, matBody)));
        wingGeo.dispose();

        const ailPivot = markNamedPart(mountPivotAtLocal(`aileron_${side}_pivot`, fuselagePivot,
            [sgn * (L.halfSpan * 0.76), L.wingRootY + 0.30 * S, L.wingRootZ - 1.88 * S],
            { role: 'control_surface', axes: ['x'], limitsDeg: { x: [-25, 25] } }
        ));
        const ailOffset = makeOffsetGroup(ailPivot, `aileron_${side}_offset`, { rot: [0, -sgn * 0.26, sgn * 0.07] });
        const ailMesh = makeMesh(`aileron_${side}_blade`, makeRoundedBox(L.halfSpan * 0.34, 0.055 * S, 0.28 * S, 0.016 * S, 1, 2.4), matBelly);
        ailMesh.position.set(0, 0, -0.14 * S);
        ailOffset.add(ailMesh);

        for (let f = 0; f < 3; f++) {
            const ft = 0.28 + f * 0.22;
            const fx = sgn * (L.rFus * 0.8 + (L.halfSpan - L.rFus * 0.8) * ft);
            const fy = L.wingRootY + 0.42 * S * ft - 0.11 * S;
            const fz = L.wingRootZ - 1.95 * S * ft - 0.42 * S;
            const canoe = makeMesh(`flap_fairing_${side}_${f}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.76 * S, 0.048 * S, 1, 2.5), matBelly);
            canoe.position.set(fx, fy, fz);
            fuselagePivot.add(canoe);
        }

        const navMat = side === 'l' ? matNavRed : matNavGreen;
        if (hasWinglets) {
            const wlPts = [
                [sgn * (L.halfSpan - 0.04 * S), wingTipY - 0.01 * S, wingTipZ],
                [sgn * (L.halfSpan + 0.18 * S), wingTipY + 0.22 * S, wingTipZ - 0.18 * S],
                [sgn * (L.halfSpan + 0.34 * S), wingTipY + 0.86 * S, wingTipZ - 0.48 * S]
            ];
            const wlStations = [
                { t: 0.0, profile: 'airfoil', thickness: 0.085 * S, chord: 0.68 * S },
                { t: 0.4, profile: 'airfoil', thickness: 0.065 * S, chord: 0.46 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.040 * S, chord: 0.22 * S }
            ];
            const wlGeo = makeLoftSurface(wlPts, wlStations, {
                tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
            });
            fuselagePivot.add(makeMesh(`sharklet_winglet_${side}`, wlGeo, matLivery));
            wlGeo.dispose();

            const navLens = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.14 * S, 0.025 * S, 1, 2.4), navMat, false);
            navLens.position.set(sgn * (L.halfSpan + 0.12 * S), wingTipY + 0.14 * S, wingTipZ + 0.18 * S);
            fuselagePivot.add(navLens);
        } else {
            const tipCap = makeMesh(`wingtip_cap_${side}`, makeRoundedBox(0.18 * S, 0.09 * S, 0.68 * S, 0.04 * S, 1, 2.5), matLivery);
            tipCap.position.set(sgn * (L.halfSpan + 0.04 * S), wingTipY, wingTipZ);
            const navLens = makeMesh(`wingtip_nav_${side}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.16 * S, 0.025 * S, 1, 2.4), navMat, false);
            navLens.position.set(sgn * (L.halfSpan + 0.11 * S), wingTipY, wingTipZ + 0.20 * S);
            fuselagePivot.add(tipCap, navLens);
        }
    }

    const nacelleOuter = makeLatheProfile([
        [L.rEng * 0.80, 0.0],
        [L.rEng * 0.96, 0.18 * S],
        [L.rEng, 0.56 * S],
        [L.rEng * 0.92, 1.15 * S],
        [L.rEng * 0.74, L.engLen],
        [L.rEng * 0.64, L.engLen],
        [L.rEng * 0.76, 0.30 * S],
        [L.rEng * 0.72, 0.06 * S],
        [L.rEng * 0.80, 0.0]
    ], 18);
    nacelleOuter.rotateX(-Math.PI * 0.5);

    const intakeLipGeo = makeLatheProfile([
        [L.rEng * 0.74, 0.0],
        [L.rEng * 0.88, 0.02 * S],
        [L.rEng * 0.94, 0.14 * S],
        [L.rEng * 0.78, 0.16 * S],
        [L.rEng * 0.74, 0.0]
    ], 18);
    intakeLipGeo.rotateX(-Math.PI * 0.5);

    const coreNozzleGeo = makeLatheProfile([
        [L.rEng * 0.44, 0.0],
        [L.rEng * 0.32, 0.44 * S],
        [L.rEng * 0.25, 0.44 * S],
        [L.rEng * 0.36, 0.0],
        [L.rEng * 0.44, 0.0]
    ], 14);
    coreNozzleGeo.rotateX(-Math.PI * 0.5);

    const tailConeGeo = makeLatheProfile([
        [0, 0.0],
        [L.rEng * 0.22, 0.04 * S],
        [L.rEng * 0.12, 0.34 * S],
        [0, 0.54 * S]
    ], 12);
    tailConeGeo.rotateX(-Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([
        [0, 0.0],
        [L.rSpinner, 0.04 * S],
        [L.rSpinner * 0.62, 0.18 * S],
        [0, 0.26 * S]
    ], 12);
    spinnerGeo.rotateX(Math.PI * 0.5);

    const bladeGeo = makeRoundedBox(0.08 * S, L.rEng * 0.62, 0.022 * S, 0.008 * S, 1, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ex = sgn * L.engX;
        const pylonPts = [
            [0, 0], [0.95 * S, 0], [0.82 * S, 0.54 * S], [-0.42 * S, 0.54 * S], [-0.28 * S, 0.10 * S]
        ];
        const pylonGeo = makeBeveledExtrude(pylonPts, 0.20 * S, 0.025 * S, { axis: 'x' });
        const pylon = makeMesh(`engine_pylon_${side}`, pylonGeo, matBelly);
        pylon.position.set(ex, L.engY + L.rEng * 0.72, L.engZ - 0.55 * S);
        fuselagePivot.add(pylon);
        pylonGeo.dispose();

        const nac = markNamedPart(makeMesh(`engine_nacelle_${side}`, nacelleOuter, matBody));
        nac.position.set(ex, L.engY, L.engZ + L.engLen * 0.5);
        const lip = makeMesh(`engine_intake_lip_${side}`, intakeLipGeo, matMetal);
        lip.position.set(ex, L.engY, L.engZ + L.engLen * 0.5 + 0.02 * S);
        const coreNoz = makeMesh(`engine_core_nozzle_${side}`, coreNozzleGeo, matDarkMetal);
        coreNoz.position.set(ex, L.engY, L.engZ - L.engLen * 0.44);
        const tCone = makeMesh(`engine_exhaust_cone_${side}`, tailConeGeo, matMetal);
        tCone.position.set(ex, L.engY, L.engZ - L.engLen * 0.54);
        fuselagePivot.add(nac, lip, coreNoz, tCone);

        const fanPivot = markNamedPart(mountPivotAtLocal(`fan_${side}_pivot`, fuselagePivot,
            [ex, L.engY, L.engZ + L.engLen * 0.26],
            { role: 'engine_fan', axes: ['z'], limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 180, spinAxis: 'z' } }
        ));
        fanPivot.add(makeMesh(`fan_spinner_${side}`, spinnerGeo, matSpinner));
        for (let b = 0; b < 8; b++) {
            const ang = (b / 8) * Math.PI * 2;
            const holder = new THREE.Group();
            holder.rotation.z = ang;
            const bl = makeMesh(`fan_blade_${side}_${b}`, bladeGeo, matFan);
            bl.position.set(0, L.rEng * 0.42, 0.02 * S);
            bl.rotation.y = 0.42;
            holder.add(bl);
            fanPivot.add(holder);
        }
    }
    nacelleOuter.dispose();
    intakeLipGeo.dispose();
    coreNozzleGeo.dispose();
    tailConeGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();

    const finPts = [
        [0, L.fusY + 0.48 * S, L.tailFinZ],
        [0, L.fusY + 0.48 * S + L.tailFinH * 0.48, L.tailFinZ - 0.62 * S],
        [0, L.fusY + 0.48 * S + L.tailFinH, L.tailFinZ - 1.28 * S]
    ];
    const finStations = [
        { t: 0.0, profile: 'airfoil', thickness: 0.24 * S, chord: 2.15 * S },
        { t: 0.5, profile: 'airfoil', thickness: 0.16 * S, chord: 1.48 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.09 * S, chord: 0.88 * S }
    ];
    const finGeo = makeLoftSurface(finPts, finStations, {
        tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    });
    const finMesh = markNamedPart(makeMesh('vertical_stabilizer', finGeo, matLivery));
    fuselagePivot.add(finMesh);
    finGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        mountSurfaceDecal(`tail_logo_${side}`, finMesh, matTailDecal, [0.76 * S, 0.76 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
            offsetUV: [0, 0.12 * S], parent: fuselagePivot
        });
    }

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot,
        [0, L.fusY + 0.48 * S + L.tailFinH * 0.46, L.tailFinZ - 1.38 * S],
        { role: 'control_surface', axes: ['y'], limitsDeg: { y: [-28, 28] } }
    ));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [-0.46, 0, 0] });
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.08 * S, L.tailFinH * 0.82, 0.44 * S, 0.022 * S, 1, 2.4), matStripe);
    rudderBlade.position.set(0, 0, -0.22 * S);
    rudderOffset.add(rudderBlade);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hPts = [
            [sgn * 0.16 * S, L.fusY + 0.24 * S, -L.halfL + 1.05 * S],
            [sgn * L.hStabHalfSpan, L.fusY + 0.40 * S, -L.halfL + 0.12 * S]
        ];
        const hStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.14 * S, chord: 1.24 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.56 * S }
        ];
        const hGeo = makeLoftSurface(hPts, hStations, {
            tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side
        });
        fuselagePivot.add(makeMesh(`horiz_stabilizer_${side}`, hGeo, matBody));
        hGeo.dispose();
    }

    const nosePivotY = L.fusY - L.rFus * 0.82;
    const noseStrutLen = nosePivotY - L.rWheelFront;
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot,
        [0, nosePivotY, L.gearFrontZ],
        { role: 'landing_gear_retract', axes: ['x'], limitsDeg: { x: [0, 90] } }
    ));
    const gearFrontOffset = makeOffsetGroup(gearFrontPivot, 'gear_front_offset', { rot: [(1 - gearDeployed) * 1.48, 0, 0] });
    makeStrutBetween('nose_gear_strut', [0, 0.06 * S, 0], [0, -noseStrutLen + 0.06 * S, 0], [0.055 * S, 0.042 * S], matMetal, { parent: gearFrontOffset });
    makeStrutBetween('nose_gear_brace', [0, -0.02 * S, -0.26 * S], [0, -noseStrutLen * 0.58, 0], 0.026 * S, matDarkMetal, { parent: gearFrontOffset });
    const noseFork = makeMesh('nose_gear_fork', makeRoundedBox(0.32 * S, 0.07 * S, 0.09 * S, 0.02 * S, 1, 2.4), matDarkMetal);
    noseFork.position.set(0, -noseStrutLen, 0);
    gearFrontOffset.add(noseFork);

    const noseLandingLight = makeMesh('nose_landing_light', makeRoundedBox(0.11 * S, 0.07 * S, 0.06 * S, 0.02 * S, 1, 2.4), matLandingLight, false);
    noseLandingLight.position.set(0, -noseStrutLen * 0.36, 0.065 * S);
    gearFrontOffset.add(noseLandingLight);

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontOffset,
        [0, -noseStrutLen, 0],
        { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
    ));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wHost = new THREE.Group();
        wHost.position.set(sgn * 0.14 * S, 0, 0);
        wheelFrontPivot.add(wHost);
        buildVehicleWheel(`wheel_front_${side}`, wHost, {
            scale: S, wheelR: L.rWheelFront, tireW: L.tireWFront, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matDarkMetal, caliper: matLivery });
    }

    const doorOpenAngle = gearDeployed * 1.42;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nDoor = makeMesh(`nose_gear_door_${side}`, makeRoundedBox(0.22 * S, 0.03 * S, 0.72 * S, 0.008 * S, 1, 2.4), matBelly);
        nDoor.position.set(sgn * (0.20 * S + gearDeployed * 0.08 * S), nosePivotY - gearDeployed * 0.10 * S, L.gearFrontZ - 0.14 * S);
        nDoor.rotation.z = sgn * doorOpenAngle;
        fuselagePivot.add(nDoor);
    }

    const mainPivotY = L.wingRootY - 0.12 * S;
    const mainStrutLen = mainPivotY - L.rWheelMain;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot,
            [sgn * L.gearMainX, mainPivotY, L.gearMainZ],
            { role: 'landing_gear_retract', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-88, 0] : [0, 88] } }
        ));
        const gOffset = makeOffsetGroup(gPivot, `gear_${side}_offset`, { rot: [0, 0, -sgn * (1 - gearDeployed) * 1.48] });
        makeStrutBetween(`main_gear_strut_${side}`, [0, 0.08 * S, 0], [0, -mainStrutLen + 0.06 * S, 0], [0.068 * S, 0.052 * S], matMetal, { parent: gOffset });
        makeStrutBetween(`main_gear_brace_${side}`, [-sgn * 0.36 * S, 0.04 * S, 0], [0, -mainStrutLen * 0.56, 0], 0.032 * S, matDarkMetal, { parent: gOffset });
        const mainAxle = makeMesh(`main_gear_axle_${side}`, makeRoundedBox(0.42 * S, 0.09 * S, 0.11 * S, 0.024 * S, 1, 2.4), matDarkMetal);
        mainAxle.position.set(0, -mainStrutLen, 0);
        gOffset.add(mainAxle);

        const mDoor = makeMesh(`main_gear_door_${side}`, makeRoundedBox(0.03 * S, 0.64 * S, 0.44 * S, 0.008 * S, 1, 2.4), matBelly);
        mDoor.position.set(sgn * 0.10 * S, -mainStrutLen * 0.36, 0);
        gOffset.add(mDoor);

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_main_${side}_pivot`, gOffset,
            [0, -mainStrutLen, 0],
            { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
        ));
        for (const [wIdx, wSide] of [['in', -sgn], ['out', sgn]]) {
            const wHost = new THREE.Group();
            wHost.position.set(wSide * 0.18 * S, 0, 0);
            wPivot.add(wHost);
            buildVehicleWheel(`wheel_main_${side}_${wIdx}`, wHost, {
                scale: S, wheelR: L.rWheelMain, tireW: L.tireWMain, side: wSide > 0 ? 'l' : 'r', spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matDarkMetal, caliper: matLivery });
        }
    }

    addSocket('driver_seat', fuselagePivot, [0.24 * S, cockpitY - 0.10 * S, cockpitZ - 0.24 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', fuselagePivot, [L.engX, L.engY, L.engZ - L.engLen * 0.72], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-L.engX, L.engY, L.engZ - L.engLen * 0.72], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addSocketArray({
        baseName: 'passenger_seat',
        parentNode: fuselagePivot,
        origin: [-0.42 * S, L.fusY - 0.16 * S, winStartZ - 0.25 * S],
        step: [0.84 * S, 0, -0.68 * S],
        counts: [2, 1, 8],
        rot: [0, 0, 0],
        accepts: ['character_driver'],
        description: 'Interior 2x8 passenger cabin seating array'
    });

    addCollider({
        name: 'col_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, L.fusY, 0], halfExtents: [L.rFus, L.rFus, L.halfL], layer: 'vehicle'
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: fuselagePivot,
            center: [sgn * (L.halfSpan * 0.54), L.wingRootY + 0.18 * S, L.wingRootZ - 0.95 * S],
            rot: [0, -sgn * 0.32, sgn * 0.08],
            halfExtents: [L.halfSpan * 0.46, 0.18 * S, 0.85 * S], layer: 'vehicle'
        });
    }
    addCollider({
        name: 'col_tail_fin', type: 'box', parentNode: fuselagePivot,
        center: [0, L.fusY + 0.48 * S + L.tailFinH * 0.5, L.tailFinZ - 0.62 * S],
        halfExtents: [0.18 * S, L.tailFinH * 0.5, 0.92 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            wheelRadius: Number(L.rWheelMain.toFixed(4))
        }
    });
}