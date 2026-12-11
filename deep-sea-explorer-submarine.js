// Asset: deep_sea_explorer_submarine | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Watertight hollow bow cabin + articulated dive planes, hatch, periscope, rudder & propeller

export const meta = {
    id: 'deep_sea_explorer_submarine',
    name: 'Deep-Sea Explorer Submarine',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_hatch', 'submersible'],
    sceneTags: ['vehicle', 'submarine', 'watercraft', 'submersible', 'research', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'explorer_yellow', options: ['explorer_yellow', 'abyssal_navy', 'arctic_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.2 },
        hasManipulatorArms: { type: 'boolean', group: 'structure', default: true },
        hatchOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Explorer Yellow', values: { colorway: 'explorer_yellow', accentColor: '', hullLength: 4.6, hasManipulatorArms: true, hatchOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rescue Sub', values: { colorway: 'arctic_rescue', accentColor: '', hullLength: 4.0, hasManipulatorArms: false, hatchOpen: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Research Open', values: { colorway: 'explorer_yellow', accentColor: '', hullLength: 5.4, hasManipulatorArms: true, hatchOpen: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Abyssal Night Dive', values: { colorway: 'abyssal_navy', accentColor: '#00E5FF', hullLength: 4.8, hasManipulatorArms: true, hatchOpen: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fast Recon Cruiser', values: { colorway: 'abyssal_navy', accentColor: '#FF9E2C', hullLength: 5.0, hasManipulatorArms: false, hatchOpen: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_research_station', 'ocean_patrol_hovercraft', 'deep_sea_diver_rig', 'harbor_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeRoundedBox, makeLoftSurface, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['explorer_yellow', 'abyssal_navy', 'arctic_rescue'], 'explorer_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.0, 5.4, 4.6);
    const hasManipulatorArms = options.hasManipulatorArms !== undefined ? Boolean(options.hasManipulatorArms) : true;
    const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasManipulatorArms, hatchOpen, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        explorer_yellow: { hull: '#E8B32E', ballast: '#262D38', accent: '#C93B4B', steel: '#B8C4D0', brass: '#D4A24C', light: '#FFE4A3', hullCode: 'SUB-07' },
        abyssal_navy: { hull: '#2B3E54', ballast: '#1B222C', accent: '#FF9E2C', steel: '#A8B6C4', brass: '#C89B4B', light: '#00E5FF', hullCode: 'ABY-04' },
        arctic_rescue: { hull: '#EEF5FB', ballast: '#2A3340', accent: '#D93B3B', steel: '#C2CDD8', brass: '#D4A24C', light: '#FFF2CC', hullCode: 'SAR-12' }
    };
    const pal = PALETTES[colorway] || PALETTES.explorer_yellow;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        rHull: 0.80 * S,
        rDome: 0.58 * S,
        rShroud: 0.42 * S,
        rProp: 0.34 * S,
        rHatch: 0.30 * S,
        rPeriscope: 0.048 * S,
        rPorthole: 0.17 * S,
        rSkid: 0.075 * S,
        skidH: 0.24 * S,
        hullCenterY: 1.02 * S,
        zNose: hullLength * 0.42 * S,
        zTail: -hullLength * 0.50 * S,
        sailCenterZ: 0.28 * S,
        sailH: 0.72 * S,
        sailLen: 1.32 * S,
        sailHalfW: 0.34 * S,
        sailTopY: 1.02 * S + 0.80 * S * 0.86 + 0.72 * S,
        ballastOffsetX: 0.82 * S,
        skidOffsetX: 0.56 * S,
        hasManipulatorArms
    });

    const matHull = makeMat('mat_sub_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBallast = makeMat('mat_sub_ballast', 'secondary_trim', {
        color: pal.ballast, roughness: 0.76, metalness: 0.06, microKind: 'rubber'
    });
    const matSkid = makeMat('mat_sub_skid', 'secondary_trim', {
        color: '#1E242C', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_sub_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.08
    });
    const matSteel = makeMat('mat_sub_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_sub_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_sub_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSeat = makeMat('mat_sub_seat', 'secondary_trim', {
        color: '#343B46', roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_sub_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matFloodLight = makeMat('mat_sub_floodlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matPortLight = makeMat('mat_sub_port_light', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.3,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.3,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matStbdLight = makeMat('mat_sub_stbd_light', 'emissive_core', {
        color: '#22E568', roughness: 0.14, metalness: 0.05,
        emissive: '#22E568', emissiveIntensity: nightMode ? 1.55 : 0.3,
        dayEmissive: '#22E568', dayEmissiveIntensity: 0.3,
        nightEmissive: '#22E568', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matDecalHull = makeCanvasDecal('mat_sub_hull_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(24, h * 0.16, w - 48, 22);
        ctx.fillRect(24, h * 0.80, w - 48, 14);
        ctx.fillStyle = '#181D24';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.hullCode, w * 0.5, h * 0.46, w - 64);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('DEEP RESEARCH // 4000M', w * 0.5, h * 0.70, w - 64);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.05 });

    const matDecalSonar = makeCanvasDecal('mat_sub_sonar_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0B1A24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        const cx = w * 0.34;
        const cy = h * 0.52;
        for (const rr of [46, 86, 126]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - 132, cy);
        ctx.lineTo(cx + 132, cy);
        ctx.moveTo(cx, cy - 132);
        ctx.lineTo(cx, cy + 132);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx + 52, cy - 38, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#7CEEFF';
        ctx.font = 'bold 32px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DEPTH: 2480M', w * 0.62, h * 0.30, w * 0.34);
        ctx.fillText('O2:    98%', w * 0.62, h * 0.48, w * 0.34);
        ctx.fillText('HULL:  OK', w * 0.62, h * 0.66, w * 0.34);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('SONAR ACTIVE', w * 0.62, h * 0.84, w * 0.34);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.explorer_yellow;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sub_hull) matByName.mat_sub_hull.color.set(p.hull);
        if (matByName.mat_sub_ballast) matByName.mat_sub_ballast.color.set(p.ballast);
        if (matByName.mat_sub_accent) matByName.mat_sub_accent.color.set(p.accent);
        if (matByName.mat_sub_steel) matByName.mat_sub_steel.color.set(p.steel);
        if (matByName.mat_sub_brass) matByName.mat_sub_brass.color.set(p.brass);
        if (matByName.mat_sub_floodlight) {
            matByName.mat_sub_floodlight.color.set(lx);
            setDayEmissive(matByName.mat_sub_floodlight, lx, 0.35);
            setNightEmissive(matByName.mat_sub_floodlight, lx, 1.75);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const zDomeRing = L.zNose - 0.10 * S;
    const zCabinBack = zDomeRing - 0.82 * S;
    const hullProfile = [
        [0, L.zTail],
        [0.14 * S, L.zTail + 0.04 * S],
        [0.24 * S, L.zTail + 0.28 * S],
        [0.44 * S, L.zTail + 0.72 * S],
        [0.68 * S, L.zTail + 1.30 * S],
        [L.rHull * 0.98, -0.35 * S],
        [L.rHull, 0.35 * S],
        [L.rHull * 0.96, zDomeRing - 0.56 * S],
        [L.rHull * 0.85, zDomeRing - 0.22 * S],
        [L.rDome + 0.07 * S, zDomeRing],
        [L.rDome - 0.03 * S, zDomeRing],
        [L.rDome - 0.05 * S, zCabinBack],
        [0, zCabinBack]
    ];
    const hullGeo = makeLatheProfile(hullProfile, lodSeg(28, 18), [1.04, 1.0, 0.96]);
    hullGeo.rotateX(Math.PI * 0.5);
    const hullMesh = markNamedPart(makeMesh('pressure_hull', hullGeo, matHull));
    hullMesh.position.set(0, L.hullCenterY, 0);
    fuselagePivot.add(hullMesh);
    hullGeo.dispose();

    const flangeProfile = [
        [L.rDome - 0.04 * S, -0.06 * S],
        [L.rDome + 0.11 * S, -0.06 * S],
        [L.rDome + 0.11 * S, 0.07 * S],
        [L.rDome - 0.02 * S, 0.07 * S],
        [L.rDome - 0.04 * S, -0.06 * S]
    ];
    const flangeGeo = makeLatheProfile(flangeProfile, lodSeg(24, 16));
    flangeGeo.rotateX(Math.PI * 0.5);
    const domeFlange = markNamedPart(makeMesh('bow_dome_flange', flangeGeo, matSteel));
    domeFlange.position.set(0, L.hullCenterY, zDomeRing + 0.01 * S);
    fuselagePivot.add(domeFlange);
    flangeGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.05 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rRing = L.rDome + 0.055 * S;
        const bolt = makeMesh(`dome_bolt_${i}`, boltGeo, matDarkIron);
        bolt.position.set(Math.cos(ang) * rRing, L.hullCenterY + Math.sin(ang) * rRing, zDomeRing + 0.075 * S);
        fuselagePivot.add(bolt);
    }
    boltGeo.dispose();

    const domePairs = [];
    const domeSegs = 12;
    for (let i = 0; i <= domeSegs; i++) {
        const phi = (i / domeSegs) * Math.PI * 0.5;
        domePairs.push([Math.cos(phi) * L.rDome, Math.sin(phi) * L.rDome * 0.88]);
    }
    const domeGeo = makeLatheProfile(domePairs, lodSeg(26, 18));
    domeGeo.rotateX(Math.PI * 0.5);
    const domeMesh = markNamedPart(makeMesh('bow_observation_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.hullCenterY, zDomeRing + 0.03 * S);
    fuselagePivot.add(domeMesh);
    domeGeo.dispose();

    const cockpitFloorY = L.hullCenterY - L.rDome * 0.64;
    const seatZ = zDomeRing - 0.36 * S;
    const cabinFloor = makeMesh('cockpit_floor', makeRoundedBox(L.rDome * 1.45, 0.06 * S, 0.68 * S, 0.012 * S, 1, 2.4), matBallast);
    cabinFloor.position.set(0, cockpitFloorY, seatZ + 0.04 * S);
    const seatCushion = makeMesh('pilot_seat_cushion', makeRoundedBox(0.46 * S, 0.11 * S, 0.44 * S, 0.028 * S, 2, 2.5), matSeat);
    seatCushion.position.set(0, cockpitFloorY + 0.08 * S, seatZ);
    const seatBack = makeMesh('pilot_seat_back', makeRoundedBox(0.44 * S, 0.56 * S, 0.10 * S, 0.028 * S, 2, 2.5), matSeat);
    seatBack.position.set(0, cockpitFloorY + 0.36 * S, seatZ - 0.19 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('pilot_seat_headrest', makeRoundedBox(0.28 * S, 0.18 * S, 0.09 * S, 0.026 * S, 2, 2.5), matAccent);
    seatHeadrest.position.set(0, cockpitFloorY + 0.68 * S, seatZ - 0.24 * S);
    const consoleBox = makeMesh('cockpit_console', makeRoundedBox(0.56 * S, 0.22 * S, 0.22 * S, 0.024 * S, 2, 2.4), matDarkIron);
    consoleBox.position.set(0, cockpitFloorY + 0.18 * S, zDomeRing + 0.08 * S);
    consoleBox.rotation.x = -0.32;
    fuselagePivot.add(cabinFloor, seatCushion, seatBack, seatHeadrest, consoleBox);

    mountSurfaceDecal('cockpit_sonar_screen', consoleBox, matDecalSonar, [0.46 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: fuselagePivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stick = makeTaperedTube([[0, 0, 0], [0, 0.16 * S, -0.02 * S]], [0.022 * S, 0.016 * S], 6, 8);
        const stickMesh = makeMesh(`pilot_joystick_${tag}`, stick, matSteel);
        stickMesh.position.set(sgn * 0.24 * S, cockpitFloorY + 0.12 * S, seatZ + 0.18 * S);
        fuselagePivot.add(stickMesh);
        stick.dispose();
    }

    const ballastGeo = makeRoundedBox(0.32 * S, 0.44 * S, L.hullLen * 0.48, 0.10 * S, 2, 2.5);
    const portholeFrameGeo = makeLatheProfile([
        [L.rPorthole - 0.02 * S, 0], [L.rPorthole + 0.045 * S, 0],
        [L.rPorthole + 0.045 * S, 0.065 * S], [L.rPorthole - 0.015 * S, 0.065 * S],
        [L.rPorthole - 0.02 * S, 0]
    ], lodSeg(16, 12));
    const portholeGlassGeo = makeLatheProfile([[0, 0], [L.rPorthole - 0.01 * S, 0], [L.rPorthole - 0.01 * S, 0.02 * S], [0, 0.04 * S]], lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = markNamedPart(makeMesh(`ballast_pod_${tag}`, bakeConvexEdgeHighlight(ballastGeo), matBallast));
        pod.position.set(sgn * L.ballastOffsetX, L.hullCenterY - 0.24 * S, -0.08 * S);
        fuselagePivot.add(pod);

        const stripe = makeMesh(`hull_accent_band_${tag}`, makeRoundedBox(0.06 * S, 0.10 * S, L.hullLen * 0.42, 0.015 * S, 1, 2.5), matAccent);
        stripe.position.set(sgn * (L.ballastOffsetX + 0.145 * S), L.hullCenterY - 0.24 * S, -0.08 * S);
        fuselagePivot.add(stripe);

        for (const [idx, pz] of [0.22 * S, -0.58 * S].entries()) {
            const frame = makeMesh(`side_porthole_frame_${tag}_${idx}`, portholeFrameGeo, matSteel);
            frame.rotation.z = -sgn * Math.PI * 0.5;
            frame.position.set(sgn * (L.rHull * 0.97), L.hullCenterY + 0.16 * S, pz);
            const pGlass = makeMesh(`side_porthole_glass_${tag}_${idx}`, portholeGlassGeo, matGlass, false);
            pGlass.rotation.z = -sgn * Math.PI * 0.5;
            pGlass.position.set(sgn * (L.rHull * 0.99), L.hullCenterY + 0.16 * S, pz);
            fuselagePivot.add(frame, pGlass);
        }
    }
    ballastGeo.dispose();
    portholeFrameGeo.dispose();
    portholeGlassGeo.dispose();

    const skidLen = L.hullLen * 0.56;
    const skidGeo = makeRoundedBox(0.16 * S, 0.11 * S, skidLen, 0.032 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`landing_skid_${tag}`, skidGeo, matSkid));
        skid.position.set(sgn * L.skidOffsetX, 0.055 * S, -0.06 * S);
        fuselagePivot.add(skid);

        for (const [si, sz] of [skidLen * 0.34 - 0.06 * S, -skidLen * 0.34 - 0.06 * S].entries()) {
            makeStrutBetween(
                `skid_strut_${tag}_${si}`,
                [sgn * L.skidOffsetX, 0.09 * S, sz],
                [sgn * (L.skidOffsetX * 0.72), L.hullCenterY - L.rHull * 0.76, sz],
                [0.048 * S, 0.055 * S], matDarkIron, { embed: 0.035 * S, parent: fuselagePivot }
            );
        }
    }
    skidGeo.dispose();

    const sailPath = [
        [0, L.hullCenterY + L.rHull * 0.68, L.sailCenterZ],
        [0, L.sailTopY, L.sailCenterZ - 0.06 * S]
    ];
    const sailGeo = makeLoftSurface(sailPath, [
        { t: 0, profile: 'airfoil', thickness: L.sailHalfW * 2.1, chord: L.sailLen * 1.12 },
        { t: 0.55, profile: 'airfoil', thickness: L.sailHalfW * 1.92, chord: L.sailLen * 0.98 },
        { t: 1.0, profile: 'airfoil', thickness: L.sailHalfW * 1.72, chord: L.sailLen * 0.86 }
    ], { tubularSeg: 10, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const sailMesh = markNamedPart(makeMesh('conning_tower_sail', sailGeo, matHull));
    fuselagePivot.add(sailMesh);
    sailGeo.dispose();

    const sailTrim = makeMesh('sail_top_coaming', makeRoundedBox(L.sailHalfW * 1.65, 0.07 * S, L.sailLen * 0.76, 0.025 * S, 2, 2.5), matBallast);
    sailTrim.position.set(0, L.sailTopY + 0.015 * S, L.sailCenterZ - 0.05 * S);
    fuselagePivot.add(sailTrim);

    const decalPlateL = makeMesh('sail_decal_plate_l', makeRoundedBox(0.018 * S, 0.30 * S, 0.62 * S, 0.005 * S, 1, 2.4), matHull);
    decalPlateL.position.set(L.sailHalfW * 0.94, L.sailTopY - L.sailH * 0.44, L.sailCenterZ - 0.04 * S);
    const decalPlateR = makeMesh('sail_decal_plate_r', makeRoundedBox(0.018 * S, 0.30 * S, 0.62 * S, 0.005 * S, 1, 2.4), matHull);
    decalPlateR.position.set(-L.sailHalfW * 0.94, L.sailTopY - L.sailH * 0.44, L.sailCenterZ - 0.04 * S);
    fuselagePivot.add(decalPlateL, decalPlateR);
    mountSurfaceDecal('hull_livery_l', decalPlateL, matDecalHull, [0.56 * S, 0.26 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: fuselagePivot });
    mountSurfaceDecal('hull_livery_r', decalPlateR, matDecalHull, [0.56 * S, 0.26 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: fuselagePivot });

    const hatchCenterZ = L.sailCenterZ - 0.16 * S;
    const wellGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rHatch - 0.04 * S, -0.18 * S],
        [L.rHatch - 0.04 * S, 0.07 * S], [L.rHatch + 0.03 * S, 0.07 * S],
        [L.rHatch + 0.03 * S, -0.04 * S], [L.rHatch - 0.04 * S, -0.18 * S]
    ], lodSeg(18, 12));
    const hatchWell = makeMesh('sail_hatch_well', wellGeo, matDarkIron);
    hatchWell.position.set(0, L.sailTopY + 0.03 * S, hatchCenterZ);
    fuselagePivot.add(hatchWell);
    wellGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', fuselagePivot, [0, L.sailTopY + 0.10 * S, hatchCenterZ - L.rHatch], {
        role: 'hatch_lid', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-hatchOpen * 1.25, 0, 0] });
    const lidGeo = makeLatheProfile([
        [0, 0], [L.rHatch + 0.02 * S, 0], [L.rHatch + 0.02 * S, 0.04 * S],
        [L.rHatch * 0.85, 0.08 * S], [0, 0.095 * S]
    ], lodSeg(18, 12));
    const hatchLid = makeMesh('sail_hatch_lid', lidGeo, matSteel);
    hatchLid.position.set(0, 0, L.rHatch);
    const wheelRimGeo = new THREE.TorusGeometry(0.11 * S, 0.016 * S, 6, 14);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    const hatchWheel = makeMesh('hatch_handwheel', wheelRimGeo, matAccent);
    hatchWheel.position.set(0, 0.125 * S, L.rHatch);
    hatchOffset.add(hatchLid, hatchWheel);
    makeStrutBetween('hatch_spoke_x', [-0.10 * S, 0.125 * S, L.rHatch], [0.10 * S, 0.125 * S, L.rHatch], 0.012 * S, matAccent, { parent: hatchOffset });
    makeStrutBetween('hatch_spoke_z', [0, 0.125 * S, L.rHatch - 0.10 * S], [0, 0.125 * S, L.rHatch + 0.10 * S], 0.012 * S, matAccent, { parent: hatchOffset });
    lidGeo.dispose();
    wheelRimGeo.dispose();

    const periscopePivot = markNamedPart(mountPivotAtLocal('periscope_pivot', fuselagePivot, [0, L.sailTopY - 0.02 * S, L.sailCenterZ + 0.24 * S], {
        role: 'periscope_mast', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 0.55 * S] }
    }));
    const periscopeOffset = makeOffsetGroup(periscopePivot, 'periscope_offset', { rot: [0, 0, 0], pos: [0, hatchOpen * 0.42 * S, 0] });
    const scopeMastGeo = makeLatheProfile([[0, -0.35 * S], [L.rPeriscope, -0.35 * S], [L.rPeriscope * 0.86, 0.54 * S], [0, 0.54 * S]], 12);
    const scopeMast = makeMesh('periscope_mast', scopeMastGeo, matSteel);
    const scopeHead = makeMesh('periscope_head', makeRoundedBox(0.11 * S, 0.12 * S, 0.22 * S, 0.022 * S, 2, 2.5), matDarkIron);
    scopeHead.position.set(0, 0.56 * S, 0.05 * S);
    const scopeLens = makeMesh('periscope_lens', makeRoundedBox(0.075 * S, 0.075 * S, 0.02 * S, 0.012 * S, 1, 2.4), matGlass, false);
    scopeLens.position.set(0, 0.56 * S, 0.165 * S);
    periscopeOffset.add(scopeMast, scopeHead, scopeLens);
    scopeMastGeo.dispose();

    const divePlaneGeo = makeLoftSurface([[0, 0, 0], [0.52 * S, 0, -0.06 * S]], [
        { t: 0, profile: 'airfoil', thickness: 0.072 * S, chord: 0.36 * S },
        { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.22 * S }
    ], { tubularSeg: 6, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dpPivot = markNamedPart(mountPivotAtLocal(`dive_plane_${side}_pivot`, fuselagePivot, [sgn * (L.sailHalfW * 0.84), L.sailTopY - L.sailH * 0.36, L.sailCenterZ + 0.12 * S], {
            role: 'dive_plane_pitch', axes: ['x'], limitsDeg: { x: [-28, 28] }
        }));
        const planeGeoSide = makeLoftSurface([[0, 0, 0], [sgn * 0.52 * S, 0, -0.06 * S]], [
            { t: 0, profile: 'airfoil', thickness: 0.072 * S, chord: 0.36 * S },
            { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.22 * S }
        ], { tubularSeg: 6, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        const dpMesh = makeMesh(`dive_plane_${side}`, planeGeoSide, matBallast);
        dpMesh.position.set(-sgn * 0.04 * S, 0, 0);
        dpPivot.add(dpMesh);
        planeGeoSide.dispose();
    }
    divePlaneGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const navLamp = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.065 * S, 0.065 * S, 0.11 * S, 0.016 * S, 1, 2.4), sgn > 0 ? matPortLight : matStbdLight, false);
        navLamp.position.set(sgn * (L.sailHalfW * 0.90), L.sailTopY - 0.08 * S, L.sailCenterZ + 0.28 * S);
        fuselagePivot.add(navLamp);
    }

    const commsMast = makeTaperedTube([[L.sailHalfW * 0.44, L.sailTopY - 0.04 * S, L.sailCenterZ - 0.44 * S], [L.sailHalfW * 0.48, L.sailTopY + 0.68 * S, L.sailCenterZ - 0.48 * S]], [0.024 * S, 0.008 * S], 6, 8);
    const commsBeacon = makeMesh('top_strobe_beacon', makeRoundedBox(0.055 * S, 0.065 * S, 0.055 * S, 0.016 * S, 1, 2.5), matFloodLight, false);
    commsBeacon.position.set(L.sailHalfW * 0.48, L.sailTopY + 0.69 * S, L.sailCenterZ - 0.48 * S);
    fuselagePivot.add(makeMesh('comms_antenna_mast', commsMast, matSteel), commsBeacon);
    commsMast.dispose();

    for (let r = 0; r < 4; r++) {
        const ry = L.hullCenterY + L.rHull * 0.72 + r * 0.16 * S;
        makeStrutBetween(`sail_ladder_rung_${r}`, [L.sailHalfW * 0.96, ry, L.sailCenterZ - 0.34 * S], [L.sailHalfW * 0.96, ry, L.sailCenterZ - 0.14 * S], 0.012 * S, matSteel, { parent: fuselagePivot });
    }

    const sonarPod = makeMesh('stbd_doppler_sonar_pod', makeRoundedBox(0.20 * S, 0.22 * S, 0.58 * S, 0.055 * S, 2, 2.5), matAccent);
    sonarPod.position.set(-(L.ballastOffsetX + 0.12 * S), L.hullCenterY + 0.04 * S, -0.32 * S);
    const tetherReelGeo = makeLatheProfile([[0, -0.07 * S], [0.16 * S, -0.07 * S], [0.16 * S, -0.045 * S], [0.11 * S, -0.045 * S], [0.11 * S, 0.045 * S], [0.16 * S, 0.045 * S], [0.16 * S, 0.07 * S], [0, 0.07 * S]], 14);
    const tetherReel = makeMesh('stbd_tether_reel', tetherReelGeo, matBrass);
    tetherReel.rotation.z = Math.PI * 0.5;
    tetherReel.position.set(-(L.rHull * 0.92), L.hullCenterY + 0.24 * S, -0.92 * S);
    fuselagePivot.add(sonarPod, tetherReel);
    tetherReelGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [L.rShroud - 0.05 * S, -0.22 * S],
        [L.rShroud + 0.03 * S, -0.18 * S],
        [L.rShroud + 0.05 * S, 0.02 * S],
        [L.rShroud + 0.02 * S, 0.20 * S],
        [L.rShroud - 0.05 * S, 0.18 * S],
        [L.rShroud - 0.06 * S, -0.02 * S],
        [L.rShroud - 0.05 * S, -0.22 * S]
    ], lodSeg(24, 16));
    shroudGeo.rotateX(Math.PI * 0.5);
    const kortNozzle = markNamedPart(makeMesh('kort_propeller_shroud', shroudGeo, matBallast));
    kortNozzle.position.set(0, L.hullCenterY, L.zTail - 0.14 * S);
    fuselagePivot.add(kortNozzle);
    shroudGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(
            `shroud_strut_${i}`,
            [Math.cos(ang) * 0.12 * S, L.hullCenterY + Math.sin(ang) * 0.12 * S, L.zTail + 0.08 * S],
            [Math.cos(ang) * (L.rShroud - 0.01 * S), L.hullCenterY + Math.sin(ang) * (L.rShroud - 0.01 * S), L.zTail - 0.08 * S],
            0.024 * S, matSteel, { embed: 0.03 * S, parent: fuselagePivot }
        );
    }

    const propellerPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', fuselagePivot, [0, L.hullCenterY, L.zTail - 0.14 * S], {
        role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z' }
    }));
    const hubGeo = makeLatheProfile([[0, -0.14 * S], [0.06 * S, -0.10 * S], [0.11 * S, 0.02 * S], [0.11 * S, 0.18 * S], [0, 0.18 * S]], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    propellerPivot.add(makeMesh('propeller_hub', hubGeo, matBrass));
    hubGeo.dispose();

    const bladeGeo = makeLoftSurface([[0, 0.06 * S, 0], [0, L.rProp, 0]], [
        { t: 0, profile: 'airfoil', thickness: 0.028 * S, chord: 0.12 * S, twistDeg: 24 },
        { t: 0.65, profile: 'airfoil', thickness: 0.022 * S, chord: 0.19 * S, twistDeg: 38 },
        { t: 1.0, profile: 'airfoil', thickness: 0.012 * S, chord: 0.10 * S, twistDeg: 46 }
    ], { tubularSeg: 6, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });
    for (let i = 0; i < 5; i++) {
        const bWrap = new THREE.Group();
        bWrap.name = `prop_blade_wrap_${i}`;
        bWrap.rotation.z = (i / 5) * Math.PI * 2;
        bWrap.add(makeMesh(`propeller_blade_${i}`, bladeGeo, matBrass));
        propellerPivot.add(bWrap);
    }
    bladeGeo.dispose();

    const finTopGeo = makeLoftSurface([[0, 0, 0], [0, 0.68 * S, -0.18 * S]], [
        { t: 0, profile: 'airfoil', thickness: 0.10 * S, chord: 0.64 * S },
        { t: 1, profile: 'airfoil', thickness: 0.055 * S, chord: 0.32 * S }
    ], { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const finTop = markNamedPart(makeMesh('stern_fin_top', finTopGeo, matHull));
    finTop.position.set(0, L.hullCenterY + 0.18 * S, L.zTail + 0.48 * S);
    const finBotGeo = makeLoftSurface([[0, 0, 0], [0, -0.52 * S, -0.12 * S]], [
        { t: 0, profile: 'airfoil', thickness: 0.09 * S, chord: 0.56 * S },
        { t: 1, profile: 'airfoil', thickness: 0.05 * S, chord: 0.28 * S }
    ], { tubularSeg: 6, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const finBot = makeMesh('stern_fin_bot', finBotGeo, matBallast);
    finBot.position.set(0, L.hullCenterY - 0.16 * S, L.zTail + 0.48 * S);
    fuselagePivot.add(finTop, finBot);
    finTopGeo.dispose();
    finBotGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.hullCenterY + 0.42 * S, L.zTail + 0.16 * S], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-30, 30] }
    }));
    const rudderBlade = makeMesh('rudder_blade', makeRoundedBox(0.055 * S, 0.52 * S, 0.24 * S, 0.015 * S, 2, 2.4), matAccent);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderPivot.add(rudderBlade);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sternPlaneGeo = makeLoftSurface([[0, 0, 0], [sgn * 0.64 * S, 0, -0.10 * S]], [
            { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.48 * S },
            { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.24 * S }
        ], { tubularSeg: 6, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side });
        const sternPlane = makeMesh(`stern_hydroplane_${side}`, sternPlaneGeo, matBallast);
        sternPlane.position.set(sgn * 0.24 * S, L.hullCenterY, L.zTail + 0.48 * S);
        fuselagePivot.add(sternPlane);
        sternPlaneGeo.dispose();
    }

    const rearPanel = makeMesh('rear_service_panel', makeRecessedPanel(0.46 * S, 0.28 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.008 * S), matDarkIron);
    rearPanel.rotation.x = -Math.PI * 0.5;
    rearPanel.position.set(0, L.hullCenterY + 0.52 * S, L.zTail + 1.15 * S);
    fuselagePivot.add(rearPanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lampHousing = makeMesh(`bow_flood_housing_${tag}`, makeRoundedBox(0.18 * S, 0.14 * S, 0.20 * S, 0.03 * S, 2, 2.4), matDarkIron);
        lampHousing.position.set(sgn * 0.56 * S, L.hullCenterY + 0.46 * S, zDomeRing + 0.04 * S);
        const lampLens = makeMesh(`bow_flood_lens_${tag}`, makeRoundedBox(0.13 * S, 0.095 * S, 0.03 * S, 0.014 * S, 1, 2.5), matFloodLight, false);
        lampLens.position.set(sgn * 0.56 * S, L.hullCenterY + 0.46 * S, zDomeRing + 0.14 * S);
        makeStrutBetween(
            `bow_flood_mount_${tag}`,
            [sgn * 0.44 * S, L.hullCenterY + 0.36 * S, zDomeRing - 0.14 * S],
            [sgn * 0.56 * S, L.hullCenterY + 0.46 * S, zDomeRing + 0.02 * S],
            0.024 * S, matSteel, { embed: 0.03 * S, parent: fuselagePivot }
        );
        fuselagePivot.add(lampHousing, lampLens);
    }

    let leftClawHost = null;
    if (L.hasManipulatorArms) {
        const basket = makeMesh('specimen_basket', makeRecessedPanel(0.76 * S, 0.16 * S, 0.34 * S, 0.03 * S, 0.11 * S, 0.012 * S, { upAxis: '+y' }), matDarkIron);
        basket.position.set(0, L.skidH + 0.06 * S, zDomeRing + 0.22 * S);
        fuselagePivot.add(basket);
        makeStrutBetween('basket_brace_l', [0.30 * S, L.skidH + 0.06 * S, zDomeRing + 0.08 * S], [0.46 * S, 0.07 * S, zDomeRing - 0.36 * S], 0.025 * S, matSteel, { parent: fuselagePivot });
        makeStrutBetween('basket_brace_r', [-0.30 * S, L.skidH + 0.06 * S, zDomeRing + 0.08 * S], [-0.46 * S, 0.07 * S, zDomeRing - 0.36 * S], 0.025 * S, matSteel, { parent: fuselagePivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const armPivot = markNamedPart(mountPivotAtLocal(`arm_${side}_pivot`, fuselagePivot, [sgn * 0.54 * S, L.hullCenterY - 0.52 * S, zDomeRing - 0.18 * S], {
                role: 'manipulator_shoulder', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-40, 40] }
            }));
            const shoulderHousing = makeMesh(`arm_shoulder_${side}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.4), matDarkIron);
            armPivot.add(shoulderHousing);
            const elbowPos = [sgn * 0.08 * S, -0.14 * S, 0.42 * S];
            makeStrutBetween(`arm_upper_${side}`, [0, 0, 0], elbowPos, [0.044 * S, 0.036 * S], matSteel, { embed: 0.03 * S, parent: armPivot });

            const forearmPivot = markNamedPart(mountPivotAtLocal(`forearm_${side}_pivot`, armPivot, elbowPos, {
                role: 'manipulator_elbow', axes: ['x'], limitsDeg: { x: [-65, 25] }
            }));
            const elbowJoint = makeMesh(`arm_elbow_joint_${side}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.03 * S, 2, 2.5), matAccent);
            forearmPivot.add(elbowJoint);
            const wristPos = [-sgn * 0.08 * S, 0.02 * S, 0.38 * S];
            makeStrutBetween(`arm_lower_${side}`, [0, 0, 0], wristPos, [0.034 * S, 0.026 * S], matSteel, { embed: 0.025 * S, parent: forearmPivot });

            for (const fSgn of [-1, 1]) {
                const finger = makeMesh(`arm_claw_${side}_${fSgn > 0 ? 'a' : 'b'}`, makeRoundedBox(0.024 * S, 0.032 * S, 0.13 * S, 0.008 * S, 1, 2.4), matDarkIron);
                finger.position.set(wristPos[0] + fSgn * 0.042 * S, wristPos[1], wristPos[2] + 0.06 * S);
                finger.rotation.y = -fSgn * 0.24;
                forearmPivot.add(finger);
            }
            if (side === 'l') leftClawHost = forearmPivot;
        }
    }

    addSocket('driver_seat', fuselagePivot, [0, cockpitFloorY + 0.14 * S, seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx', propellerPivot, [0, 0, -0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    if (leftClawHost) {
        addSocket('claw_tip', leftClawHost, [-0.08 * S, 0.02 * S, 0.50 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(fuselagePivot, { name: 'col_sub_hull', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_sub_sail', type: 'box', parentNode: fuselagePivot,
        center: [0, L.sailTopY - L.sailH * 0.5, L.sailCenterZ],
        halfExtents: [L.sailHalfW + 0.04 * S, L.sailH * 0.52, L.sailLen * 0.52],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            envelopeLength: Number(L.hullLen.toFixed(4)),
            cabinClearance: Number((L.rDome * 1.5).toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}