// Asset: harbor_fishing_boat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized coastal fishing trawler with chined dual-tone hull, 3-sided glazed wheelhouse,
// articulated propeller/rudder/radar/cabin-door/derrick-boom pivots, and asymmetric harbor deck gear.

export const meta = {
    id: 'harbor_fishing_boat',
    name: 'Harbor Fishing Boat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rotating_radar', 'articulated_crane'],
    sceneTags: ['boat', 'fishing', 'trawler', 'harbor', 'port', 'maritime', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_classic', options: ['harbor_classic', 'nordic_navy', 'tropical_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.2 },
        hasFishingRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Classic', values: { colorway: 'harbor_classic', accentColor: '', hullLength: 5.6, hasFishingRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Skiff', values: { colorway: 'tropical_teal', accentColor: '', hullLength: 4.8, hasFishingRig: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Trawler Open', values: { colorway: 'harbor_classic', accentColor: '', hullLength: 6.4, hasFishingRig: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Watch', values: { colorway: 'nordic_navy', accentColor: '#FF9E2C', hullLength: 5.8, hasFishingRig: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Pilot Boat', values: { colorway: 'nordic_navy', accentColor: '#00E5FF', hullLength: 5.2, hasFishingRig: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_wooden_pier', 'port_lighthouse_beacon', 'harbor_cargo_crane', 'dockside_fish_crates'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_classic', 'nordic_navy', 'tropical_teal'], 'harbor_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.4, 5.6);
    const hasFishingRig = options.hasFishingRig !== undefined ? Boolean(options.hasFishingRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFishingRig, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_classic: { hullUpper: '#EEF5FB', hullLower: '#B8363B', cabin: '#F4EDE1', trim: '#253954', crate: '#2F6FD6', lamp: '#FF9E2C' },
        nordic_navy: { hullUpper: '#2B4162', hullLower: '#9C2D36', cabin: '#E9EEF4', trim: '#1F242D', crate: '#D97B29', lamp: '#FFAE42' },
        tropical_teal: { hullUpper: '#2E8A8C', hullLower: '#C44536', cabin: '#FFF6E5', trim: '#293B47', crate: '#E59F2C', lamp: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_classic;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const L = strictLayout({
        S,
        hullLength: len,
        halfL,
        beamW: 2.34 * S,
        halfW: 1.17 * S,
        keelY: 0.0 * S,
        waterlineY: 0.48 * S,
        deckY: 0.94 * S,
        gunwaleH: 0.34 * S,
        gunwaleTopY: 1.28 * S,
        cabinFrontZ: halfL * 0.44,
        cabinRearZ: -halfL * 0.04,
        cabinW: 1.46 * S,
        cabinH: 1.44 * S,
        cabinRoofY: 0.94 * S + 1.44 * S,
        rProp: 0.24 * S,
        propY: 0.24 * S,
        propZ: -halfL + 0.14 * S,
        rudderY: 0.28 * S,
        rudderZ: -halfL - 0.10 * S,
        rFender: 0.14 * S,
        rBuoy: 0.23 * S,
        rStack: 0.095 * S,
        rMast: 0.048 * S,
        radarY: 0.94 * S + 1.44 * S + 0.96 * S,
        radarZ: halfL * 0.22,
        gantryZ: -halfL * 0.62,
        hasFishingRig
    });

    const matHullUpper = makeMat('mat_boat_hull_upper', 'primary_surface', { color: pal.hullUpper, roughness: 0.32, metalness: 0.08, hdrClearcoat: 0.45, microKind: 'panel_lines' });
    const matHullLower = makeMat('mat_boat_hull_lower', 'secondary_trim', { color: pal.hullLower, roughness: 0.52, metalness: 0.04 });
    const matCabin = makeMat('mat_boat_cabin', 'primary_surface', { color: pal.cabin, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.30 });
    const matTrim = makeMat('mat_boat_trim', 'secondary_trim', { color: pal.trim, roughness: 0.58, metalness: 0.12 });
    const matWoodDeck = makeMat('mat_boat_wood_deck', 'wood_natural', { color: '#9C6B3F', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_boat_wood_dark', 'wood_natural', { color: '#6E4726', roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matRubber = makeMat('mat_boat_rubber', 'secondary_trim', { color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_boat_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_boat_iron', 'metal_hardware', { color: '#3E4652', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matBuoy = makeMat('mat_boat_buoy', 'cloth_accent', { color: '#E85D2A', roughness: 0.46, metalness: 0.04 });
    const matCrate = makeMat('mat_boat_crate', 'cloth_accent', { color: pal.crate, roughness: 0.48, metalness: 0.04 });
    const matNet = makeMat('mat_boat_net', 'cloth_accent', { color: '#3B6E5C', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matRope = makeMat('mat_boat_rope', 'wood_natural', { color: '#CBB183', roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matLamp = makeMat('mat_boat_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25, nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_boat_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_boat_nav_green', 'emissive_core', {
        color: '#22E56B', roughness: 0.14, metalness: 0.05,
        emissive: '#22E56B', emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: '#22E56B', dayEmissiveIntensity: 0.22, nightEmissive: '#22E56B', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matTransomDecal = makeCanvasDecal('mat_boat_transom_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1D2C42';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HARBOR STAR', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('PORT 07 • COASTAL', w * 0.5, h * 0.76, w - 72);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.08 });

    const matHullRegDecal = makeCanvasDecal('mat_boat_reg_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1F2B3D';
        ctx.fillRect(8, 16, w - 16, h - 32);
        ctx.strokeStyle = '#E85D2A';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 22, w - 28, h - 44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FB-07', w * 0.5, h * 0.52, w - 48);
    }, { width: 384, height: 160, roughness: 0.42, metalness: 0.06 });

    const matSonarDecal = makeCanvasDecal('mat_boat_sonar_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0A1E28';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1DE9B6';
        ctx.lineWidth = 4;
        for (const r of [42, 86, 130]) {
            ctx.beginPath();
            ctx.arc(w * 0.34, h * 0.5, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(w * 0.42, h * 0.38, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DEPTH 18m', w * 0.56, h * 0.36, w * 0.40);
        ctx.fillText('HDG 042°', w * 0.56, h * 0.60, w * 0.40);
        ctx.fillText('12.4 KTS', w * 0.56, h * 0.82, w * 0.40);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: '#1DE9B6', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#1DE9B6', dayEmissiveIntensity: 0.35, nightEmissive: '#1DE9B6', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_classic;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_boat_hull_upper) matByName.mat_boat_hull_upper.color.set(p.hullUpper);
        if (matByName.mat_boat_hull_lower) matByName.mat_boat_hull_lower.color.set(p.hullLower);
        if (matByName.mat_boat_cabin) matByName.mat_boat_cabin.color.set(p.cabin);
        if (matByName.mat_boat_trim) matByName.mat_boat_trim.color.set(p.trim);
        if (matByName.mat_boat_crate) matByName.mat_boat_crate.color.set(p.crate);
        if (matByName.mat_boat_lamp) {
            matByName.mat_boat_lamp.color.set(lx);
            setDayEmissive(matByName.mat_boat_lamp, lx, 0.25);
            setNightEmissive(matByName.mat_boat_lamp, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const hullPts = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.60],
        [0, 0, -L.halfL * 0.12],
        [0, 0, L.halfL * 0.36],
        [0, 0, L.halfL * 0.74],
        [0, 0, L.halfL]
    ];
    const hullSpecs = [
        { t: 0.00, wKeel: 0.56 * S, wChine: 0.92 * S, wSheer: 1.00 * S, yBot: 0.18 * S, yChine: L.waterlineY, yTop: L.deckY },
        { t: 0.20, wKeel: 0.68 * S, wChine: 1.08 * S, wSheer: 1.15 * S, yBot: 0.08 * S, yChine: L.waterlineY, yTop: L.deckY },
        { t: 0.44, wKeel: 0.70 * S, wChine: 1.10 * S, wSheer: L.halfW, yBot: 0.06 * S, yChine: L.waterlineY, yTop: L.deckY },
        { t: 0.68, wKeel: 0.52 * S, wChine: 0.94 * S, wSheer: 1.06 * S, yBot: 0.10 * S, yChine: L.waterlineY + 0.03 * S, yTop: L.deckY + 0.08 * S },
        { t: 0.87, wKeel: 0.22 * S, wChine: 0.54 * S, wSheer: 0.68 * S, yBot: 0.24 * S, yChine: L.waterlineY + 0.10 * S, yTop: L.deckY + 0.20 * S },
        { t: 1.00, wKeel: 0.03 * S, wChine: 0.05 * S, wSheer: 0.07 * S, yBot: 0.44 * S, yChine: L.waterlineY + 0.22 * S, yTop: L.deckY + 0.34 * S }
    ];

    const lowerStations = hullSpecs.map((st) => ({
        t: st.t,
        profile: [
            [0, st.yBot],
            [st.wKeel, st.yBot + 0.06 * S],
            [st.wChine, st.yChine],
            [0, st.yChine],
            [-st.wChine, st.yChine],
            [-st.wKeel, st.yBot + 0.06 * S]
        ]
    }));
    const upperStations = hullSpecs.map((st) => ({
        t: st.t,
        profile: [
            [0, st.yChine - 0.01 * S],
            [st.wChine + 0.008 * S, st.yChine],
            [st.wSheer, st.yTop],
            [0, st.yTop],
            [-st.wSheer, st.yTop],
            [-(st.wChine + 0.008 * S), st.yChine]
        ]
    }));

    const hullLowerGeo = makeLoftSurface(hullPts, lowerStations, { tubularSeg: lodSeg(20, 12), smoothCapNormals: false });
    const hullUpperGeo = makeLoftSurface(hullPts, upperStations, { tubularSeg: lodSeg(20, 12), smoothCapNormals: false });
    const hullLowerMesh = markNamedPart(makeMesh('boat_hull_lower', hullLowerGeo, matHullLower));
    const hullUpperMesh = markNamedPart(makeMesh('boat_hull_upper', hullUpperGeo, matHullUpper));
    chassisPivot.add(hullLowerMesh, hullUpperMesh);
    hullLowerGeo.dispose();
    hullUpperGeo.dispose();

    const keelSkeg = makeMesh('boat_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, L.hullLength * 0.72, 0.025 * S, 2, 2.4)), matHullLower);
    keelSkeg.position.set(0, 0.10 * S, -0.10 * S);
    chassisPivot.add(keelSkeg);

    const deckPlankGeo = makeRoundedBox(L.beamW * 0.86, 0.055 * S, L.hullLength * 0.70, 0.014 * S, 2, 2.5);
    const deckMesh = markNamedPart(makeMesh('boat_main_deck', deckPlankGeo, matWoodDeck));
    deckMesh.position.set(0, L.deckY + 0.018 * S, -L.halfL * 0.22);
    chassisPivot.add(deckMesh);
    deckPlankGeo.dispose();

    const bowDeckPts = [
        [0, 0, L.cabinFrontZ - 0.08 * S],
        [0, 0, L.halfL * 0.74],
        [0, 0, L.halfL - 0.04 * S]
    ];
    const bowDeckStations = [
        { t: 0.0, profile: [[0, L.deckY + 0.04 * S], [0.98 * S, L.deckY + 0.06 * S], [0.98 * S, L.deckY + 0.16 * S], [0, L.deckY + 0.18 * S], [-0.98 * S, L.deckY + 0.16 * S], [-0.98 * S, L.deckY + 0.06 * S]] },
        { t: 0.56, profile: [[0, L.deckY + 0.14 * S], [0.64 * S, L.deckY + 0.16 * S], [0.64 * S, L.deckY + 0.26 * S], [0, L.deckY + 0.28 * S], [-0.64 * S, L.deckY + 0.26 * S], [-0.64 * S, L.deckY + 0.16 * S]] },
        { t: 1.0, profile: [[0, L.deckY + 0.26 * S], [0.06 * S, L.deckY + 0.28 * S], [0.06 * S, L.deckY + 0.36 * S], [0, L.deckY + 0.37 * S], [-0.06 * S, L.deckY + 0.36 * S], [-0.06 * S, L.deckY + 0.28 * S]] }
    ];
    const bowDeckGeo = makeLoftSurface(bowDeckPts, bowDeckStations, { tubularSeg: 10 });
    chassisPivot.add(makeMesh('boat_forecastle_deck', bowDeckGeo, matWoodDeck));
    bowDeckGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubPts = hullSpecs.map((st, idx) => [sgn * (st.wSheer + 0.015 * S), st.yTop - 0.03 * S, hullPts[idx][2]]);
        const rubGeo = makeTaperedTube(rubPts, 0.042 * S, lodSeg(18, 10), 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`hull_rubrail_${tag}`, rubGeo, matRubber));
        rubGeo.dispose();

        const bulwarkPts = hullSpecs.map((st, idx) => [sgn * (st.wSheer - 0.055 * S), st.yTop + L.gunwaleH * 0.50, hullPts[idx][2]]);
        const bulwarkGeo = makeTaperedTube(bulwarkPts, 0.16 * S, lodSeg(18, 10), 6, { profile: 'rect', aspect: 0.36, normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`gunwale_bulwark_${tag}`, bulwarkGeo, matHullUpper));
        bulwarkGeo.dispose();

        const capPts = hullSpecs.map((st, idx) => [sgn * (st.wSheer - 0.055 * S), st.yTop + L.gunwaleH + 0.01 * S, hullPts[idx][2]]);
        const capGeo = makeTaperedTube(capPts, 0.065 * S, lodSeg(18, 10), 8, { profile: 'rect', aspect: 0.45, normalHint: [0, 1, 0] });
        chassisPivot.add(makeMesh(`gunwale_cap_${tag}`, capGeo, matWoodDark));
        capGeo.dispose();
    }

    const transomWall = makeMesh('stern_transom_bulwark', bakeConvexEdgeHighlight(makeRoundedBox(1.94 * S, L.gunwaleH + 0.04 * S, 0.12 * S, 0.02 * S, 2, 2.4)), matHullUpper);
    transomWall.position.set(0, L.deckY + L.gunwaleH * 0.48, -L.halfL + 0.06 * S);
    const transomCap = makeMesh('stern_transom_cap', makeRoundedBox(2.00 * S, 0.055 * S, 0.16 * S, 0.014 * S, 2, 2.4), matWoodDark);
    transomCap.position.set(0, L.gunwaleTopY + 0.015 * S, -L.halfL + 0.06 * S);
    chassisPivot.add(transomWall, transomCap);
    mountSurfaceDecal('transom_nameplate', transomWall, matTransomDecal, [1.18 * S, 0.30 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot });

    const fenderGeo = new THREE.TorusGeometry(L.rFender, 0.052 * S, 8, 14);
    fenderGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, zFrac] of [-0.54, -0.14, 0.28].entries()) {
            const fz = L.halfL * zFrac;
            const fx = sgn * (L.halfW - (idx === 0 ? 0.06 * S : idx === 2 ? 0.09 * S : 0.0));
            const fender = makeMesh(`tire_fender_${tag}_${idx + 1}`, fenderGeo, matRubber);
            fender.position.set(fx + sgn * 0.045 * S, L.waterlineY + 0.24 * S, fz);
            chassisPivot.add(fender);
            makeStrutBetween(`fender_rope_${tag}_${idx + 1}`, [fx - sgn * 0.02 * S, L.gunwaleTopY, fz], [fx + sgn * 0.04 * S, L.waterlineY + 0.36 * S, fz], 0.016 * S, matRope, { parent: chassisPivot, embed: 0.02 * S });
        }
    }
    fenderGeo.dispose();

    const cabinCenterZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const cabinLen = L.cabinFrontZ - L.cabinRearZ;
    const lowerWallH = 0.72 * S;
    const winH = L.cabinH - lowerWallH - 0.12 * S;
    const winBaseY = L.deckY + lowerWallH;
    const wallT = 0.085 * S;

    const cabinBaseFront = makeMesh('cabin_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, lowerWallH, wallT, 0.018 * S, 2, 2.4)), matCabin);
    cabinBaseFront.position.set(0, L.deckY + lowerWallH * 0.5, L.cabinFrontZ - wallT * 0.5);
    const cabinBaseL = makeMesh('cabin_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(wallT, lowerWallH, cabinLen, 0.018 * S, 2, 2.4)), matCabin);
    cabinBaseL.position.set(L.cabinW * 0.5 - wallT * 0.5, L.deckY + lowerWallH * 0.5, cabinCenterZ);
    const cabinBaseR = makeMesh('cabin_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(wallT, lowerWallH, cabinLen, 0.018 * S, 2, 2.4)), matCabin);
    cabinBaseR.position.set(-L.cabinW * 0.5 + wallT * 0.5, L.deckY + lowerWallH * 0.5, cabinCenterZ);
    chassisPivot.add(cabinBaseFront, cabinBaseL, cabinBaseR);

    mountSurfaceDecal('cabin_reg_l', cabinBaseL, matHullRegDecal, [0.58 * S, 0.24 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: chassisPivot });
    mountSurfaceDecal('cabin_reg_r', cabinBaseR, matHullRegDecal, [0.58 * S, 0.24 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: chassisPivot });

    const doorW = 0.58 * S;
    const doorH = L.cabinH - 0.16 * S;
    const sidePierW = (L.cabinW - doorW) * 0.5;
    const aftPierL = makeMesh('cabin_aft_pier_l', makeRoundedBox(sidePierW, L.cabinH - 0.08 * S, wallT, 0.016 * S, 2, 2.4), matCabin);
    aftPierL.position.set(doorW * 0.5 + sidePierW * 0.5, L.deckY + (L.cabinH - 0.08 * S) * 0.5, L.cabinRearZ + wallT * 0.5);
    const aftPierR = makeMesh('cabin_aft_pier_r', makeRoundedBox(sidePierW, L.cabinH - 0.08 * S, wallT, 0.016 * S, 2, 2.4), matCabin);
    aftPierR.position.set(-(doorW * 0.5 + sidePierW * 0.5), L.deckY + (L.cabinH - 0.08 * S) * 0.5, L.cabinRearZ + wallT * 0.5);
    const aftHeader = makeMesh('cabin_aft_header', makeRoundedBox(doorW + 0.04 * S, 0.16 * S, wallT + 0.01 * S, 0.014 * S, 2, 2.4), matCabin);
    aftHeader.position.set(0, L.deckY + doorH + 0.06 * S, L.cabinRearZ + wallT * 0.5);
    const cabinVestibule = makeMesh('cabin_aft_vestibule', makeRecessedPanel(doorW + 0.08 * S, doorH + 0.04 * S, 0.24 * S, 0.04 * S, 0.19 * S, 0.01 * S, { omitBack: true }), matTrim);
    cabinVestibule.rotation.y = Math.PI;
    cabinVestibule.position.set(0, L.deckY + doorH * 0.5, L.cabinRearZ + 0.13 * S);
    chassisPivot.add(aftPierL, aftPierR, aftHeader, cabinVestibule);

    const cabinDoorPivot = markNamedPart(mountPivotAtLocal('cabin_door_pivot', chassisPivot, [-doorW * 0.48, L.deckY + 0.04 * S, L.cabinRearZ], {
        role: 'door_hinge', axes: ['y'], limitsDeg: { y: [-105, 0] }, defaultOpenRatio: 0
    }));
    const cabinDoorHost = makeOffsetGroup(cabinDoorPivot, 'cabin_door_offset', { rot: [0, -openAmount * 1.48, 0] });
    const doorLeaf = makeMesh('cabin_door_leaf', bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.04 * S, doorH - 0.06 * S, 0.055 * S, 0.014 * S, 2, 2.4)), matWoodDark);
    doorLeaf.position.set(doorW * 0.48, (doorH - 0.06 * S) * 0.5, 0);
    const doorWindow = makeMesh('cabin_door_glass', makeRoundedBox(doorW * 0.54, 0.38 * S, 0.064 * S, 0.01 * S, 1, 2.5), matGlass, false);
    doorWindow.position.set(doorW * 0.48, doorH * 0.68, 0);
    doorWindow.userData.aoOccluder = false;
    const doorHandle = makeMesh('cabin_door_handle', makeRoundedBox(0.03 * S, 0.14 * S, 0.09 * S, 0.008 * S, 1, 2.4), matBrass);
    doorHandle.position.set(doorW * 0.84, doorH * 0.44, -0.02 * S);
    cabinDoorHost.add(doorLeaf, doorWindow, doorHandle);

    const mullionGeo = makeRoundedBox(0.075 * S, winH + 0.06 * S, 0.075 * S, 0.014 * S, 2, 2.4);
    for (const [mx, mz] of [
        [L.cabinW * 0.5 - 0.045 * S, L.cabinFrontZ - 0.045 * S],
        [-L.cabinW * 0.5 + 0.045 * S, L.cabinFrontZ - 0.045 * S],
        [0, L.cabinFrontZ - 0.045 * S],
        [L.cabinW * 0.5 - 0.045 * S, L.cabinRearZ + 0.045 * S],
        [-L.cabinW * 0.5 + 0.045 * S, L.cabinRearZ + 0.045 * S]
    ]) {
        const mullion = makeMesh('cabin_mullion', mullionGeo, matTrim);
        mullion.position.set(mx, winBaseY + winH * 0.5, mz);
        chassisPivot.add(mullion);
    }
    mullionGeo.dispose();

    const glassFront = makeMesh('cabin_glass_front', makeRoundedBox(L.cabinW - 0.16 * S, winH - 0.02 * S, 0.024 * S, 0.006 * S, 1, 2.5), matGlass, false);
    glassFront.position.set(0, winBaseY + winH * 0.5, L.cabinFrontZ - 0.045 * S);
    glassFront.userData.aoOccluder = false;
    const glassL = makeMesh('cabin_glass_l', makeRoundedBox(0.024 * S, winH - 0.02 * S, cabinLen - 0.16 * S, 0.006 * S, 1, 2.5), matGlass, false);
    glassL.position.set(L.cabinW * 0.5 - 0.045 * S, winBaseY + winH * 0.5, cabinCenterZ);
    glassL.userData.aoOccluder = false;
    const glassR = makeMesh('cabin_glass_r', makeRoundedBox(0.024 * S, winH - 0.02 * S, cabinLen - 0.16 * S, 0.006 * S, 1, 2.5), matGlass, false);
    glassR.position.set(-L.cabinW * 0.5 + 0.045 * S, winBaseY + winH * 0.5, cabinCenterZ);
    glassR.userData.aoOccluder = false;
    chassisPivot.add(glassFront, glassL, glassR);

    const cabinRoof = markNamedPart(makeMesh('cabin_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.24 * S, 0.12 * S, cabinLen + 0.36 * S, 0.028 * S, 2, 2.4)), matTrim));
    cabinRoof.position.set(0, L.cabinRoofY, cabinCenterZ + 0.06 * S);
    const roofRim = makeMesh('cabin_roof_brow', makeRoundedBox(L.cabinW + 0.30 * S, 0.045 * S, 0.18 * S, 0.012 * S, 2, 2.4), matCabin);
    roofRim.position.set(0, L.cabinRoofY + 0.02 * S, L.cabinFrontZ + 0.20 * S);
    chassisPivot.add(cabinRoof, roofRim);

    const helmConsole = makeMesh('helm_console', makeRoundedBox(L.cabinW - 0.22 * S, 0.62 * S, 0.38 * S, 0.024 * S, 2, 2.4), matWoodDark);
    helmConsole.position.set(0, L.deckY + 0.31 * S, L.cabinFrontZ - 0.26 * S);
    const sonarScreen = makeMesh('helm_sonar_screen', makeRoundedBox(0.46 * S, 0.24 * S, 0.04 * S, 0.008 * S, 1, 2.5), matSonarDecal, false);
    sonarScreen.position.set(0.24 * S, L.deckY + 0.68 * S, L.cabinFrontZ - 0.24 * S);
    sonarScreen.rotation.x = -0.35;
    const captainBench = makeMesh('helm_captain_bench', makeRoundedBox(0.56 * S, 0.44 * S, 0.38 * S, 0.024 * S, 2, 2.4), matTrim);
    captainBench.position.set(-0.22 * S, L.deckY + 0.24 * S, cabinCenterZ - 0.14 * S);
    chassisPivot.add(helmConsole, sonarScreen, captainBench);

    const helmWheelGrp = makeGroup('helm_steering_wheel');
    helmWheelGrp.position.set(-0.22 * S, L.deckY + 0.72 * S, L.cabinFrontZ - 0.44 * S);
    helmWheelGrp.rotation.x = 0.25;
    const wheelRimGeo = new THREE.TorusGeometry(0.18 * S, 0.022 * S, 8, 16);
    helmWheelGrp.add(makeMesh('helm_wheel_rim', wheelRimGeo, matWoodDark));
    wheelRimGeo.dispose();
    const wheelHubGeo = makeLatheProfile([[0, -0.04 * S], [0.045 * S, -0.04 * S], [0.045 * S, 0.05 * S], [0, 0.05 * S]], 10);
    wheelHubGeo.rotateX(Math.PI * 0.5);
    helmWheelGrp.add(makeMesh('helm_wheel_hub', wheelHubGeo, matBrass));
    wheelHubGeo.dispose();
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${i + 1}`, [0, 0, 0], [Math.cos(ang) * 0.22 * S, Math.sin(ang) * 0.22 * S, 0], 0.012 * S, matWoodDark, { parent: helmWheelGrp, embed: 0.01 * S });
    }
    chassisPivot.add(helmWheelGrp);

    const stackGeo = makeLatheProfile([
        [0, 0], [L.rStack * 1.15, 0], [L.rStack * 1.15, 0.16 * S],
        [L.rStack, 0.20 * S], [L.rStack, 1.56 * S],
        [L.rStack * 1.22, 1.62 * S], [L.rStack * 0.85, 1.62 * S], [0, 1.56 * S]
    ], 12);
    const exhaustStack = markNamedPart(makeMesh('exhaust_funnel_stack', stackGeo, matIron));
    exhaustStack.position.set(-L.cabinW * 0.5 - 0.14 * S, L.deckY + 0.02 * S, L.cabinRearZ + 0.28 * S);
    const stackBand = makeMesh('exhaust_stack_band', makeLatheProfile([[0, 0], [L.rStack * 1.12, 0], [L.rStack * 1.12, 0.22 * S], [0, 0.22 * S]], 12), matBuoy);
    stackBand.position.set(-L.cabinW * 0.5 - 0.14 * S, L.deckY + 1.14 * S, L.cabinRearZ + 0.28 * S);
    chassisPivot.add(exhaustStack, stackBand);
    stackGeo.dispose();

    const buoyGrp = makeGroup('lifebuoy_port');
    buoyGrp.position.set(L.cabinW * 0.5 + 0.065 * S, L.deckY + 0.44 * S, cabinCenterZ - 0.28 * S);
    buoyGrp.rotation.y = Math.PI * 0.5;
    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.062 * S, 10, 18);
    buoyGrp.add(makeMesh('lifebuoy_ring', buoyGeo, matBuoy));
    buoyGeo.dispose();
    const bandGeo = makeRoundedBox(0.075 * S, 0.135 * S, 0.135 * S, 0.012 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const b = makeMesh(`lifebuoy_stripe_${i + 1}`, bandGeo, matCabin);
        b.position.set(Math.cos(a) * L.rBuoy, Math.sin(a) * L.rBuoy, 0);
        b.rotation.z = a;
        buoyGrp.add(b);
    }
    bandGeo.dispose();
    chassisPivot.add(buoyGrp);

    const ladderX = L.cabinW * 0.5 + 0.055 * S;
    for (const dz of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween('cabin_ladder_rail', [ladderX, L.deckY, L.cabinRearZ + 0.22 * S + dz], [ladderX, L.cabinRoofY + 0.04 * S, L.cabinRearZ + 0.22 * S + dz], 0.018 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
    }
    for (let i = 0; i < 4; i++) {
        const ry = L.deckY + (0.28 + i * 0.30) * S;
        makeStrutBetween(`cabin_ladder_rung_${i + 1}`, [ladderX, ry, L.cabinRearZ + 0.08 * S], [ladderX, ry, L.cabinRearZ + 0.36 * S], 0.014 * S, matSteel, { parent: chassisPivot, embed: 0.015 * S });
    }

    const mastPost = makeMesh('roof_mast_post', makeLatheProfile([[0, 0], [L.rMast * 1.25, 0], [L.rMast, 0.94 * S], [0, 0.96 * S]], 10), matSteel);
    mastPost.position.set(0, L.cabinRoofY + 0.04 * S, L.radarZ);
    const mastCross = makeMesh('roof_mast_crossbar', makeRoundedBox(0.84 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.4), matSteel);
    mastCross.position.set(0, L.cabinRoofY + 0.62 * S, L.radarZ);
    chassisPivot.add(mastPost, mastCross);
    makeStrutBetween('mast_stay_l', [0, L.cabinRoofY + 0.58 * S, L.radarZ], [0.46 * S, L.cabinRoofY + 0.04 * S, L.radarZ - 0.26 * S], 0.014 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('mast_stay_r', [0, L.cabinRoofY + 0.58 * S, L.radarZ], [-0.46 * S, L.cabinRoofY + 0.04 * S, L.radarZ - 0.26 * S], 0.014 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.radarY, L.radarZ], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPedestal = makeMesh('radar_pedestal', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.06 * S, 0.14 * S], [0, 0.14 * S]], 10), matCabin);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.08 * S, 0.12 * S, 0.02 * S, 2, 2.4)), matCabin);
    radarBar.position.set(0, 0.16 * S, 0);
    const radarTip = makeMesh('radar_scanner_band', makeRoundedBox(0.22 * S, 0.088 * S, 0.128 * S, 0.014 * S, 1, 2.4), matBuoy);
    radarTip.position.set(0, 0.16 * S, 0);
    radarPivot.add(radarPedestal, radarBar, radarTip);

    const mastLamp = makeMesh('masthead_steaming_light', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.02 * S, 1, 2.6), matLamp, false);
    mastLamp.position.set(0, L.cabinRoofY + 0.72 * S, L.radarZ + 0.06 * S);
    const aftFloodHousing = makeMesh('aft_floodlight_housing', makeRoundedBox(0.24 * S, 0.09 * S, 0.10 * S, 0.016 * S, 1, 2.4), matIron);
    aftFloodHousing.position.set(0, L.cabinRoofY - 0.04 * S, L.cabinRearZ - 0.10 * S);
    const aftFloodLens = makeMesh('aft_floodlight_lens', makeRoundedBox(0.18 * S, 0.055 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLamp, false);
    aftFloodLens.position.set(0, L.cabinRoofY - 0.04 * S, L.cabinRearZ - 0.155 * S);
    chassisPivot.add(mastLamp, aftFloodHousing, aftFloodLens);

    for (const [sgn, navMat, tag] of [[1, matNavRed, 'port'], [-1, matNavGreen, 'stbd']]) {
        const navBox = makeMesh(`nav_light_box_${tag}`, makeRoundedBox(0.09 * S, 0.11 * S, 0.14 * S, 0.014 * S, 1, 2.4), matTrim);
        navBox.position.set(sgn * (L.cabinW * 0.5 + 0.08 * S), L.cabinRoofY + 0.04 * S, L.cabinFrontZ - 0.12 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.06 * S, 0.07 * S, 0.06 * S, 0.014 * S, 1, 2.6), navMat, false);
        navLens.position.set(sgn * (L.cabinW * 0.5 + 0.10 * S), L.cabinRoofY + 0.04 * S, L.cabinFrontZ - 0.07 * S);
        chassisPivot.add(navBox, navLens);
    }

    const propShaft = makeStrutBetween('propeller_shaft', [0, L.propY, L.propZ + 0.44 * S], [0, L.propY, L.propZ - 0.04 * S], 0.032 * S, matBrass, { parent: chassisPivot, embed: 0.02 * S });
    chassisPivot.add(propShaft);
    const propellerPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, L.propY, L.propZ], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, -0.07 * S], [0.055 * S, -0.04 * S], [0.055 * S, 0.06 * S], [0, 0.08 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    propellerPivot.add(makeMesh('propeller_hub', propHubGeo, matBrass));
    propHubGeo.dispose();
    const bladePts = [[0, 0], [0.06 * S, 0.06 * S], [0.09 * S, L.rProp * 0.72], [0.035 * S, L.rProp], [-0.035 * S, L.rProp * 0.92], [-0.065 * S, 0.07 * S]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.018 * S, 0.004 * S, { cornerRadius: 0.012 * S });
    for (let i = 0; i < 3; i++) {
        const bladeGrp = makeGroup(`prop_blade_grp_${i + 1}`);
        bladeGrp.rotation.z = (i / 3) * Math.PI * 2;
        const blade = makeMesh(`propeller_blade_${i + 1}`, bladeGeo, matBrass);
        blade.rotation.y = 0.42;
        bladeGrp.add(blade);
        propellerPivot.add(bladeGrp);
    }
    bladeGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.rudderY, L.rudderZ], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderStock = makeStrutBetween('rudder_stock', [0, 0.14 * S, 0], [0, 0.54 * S, 0], 0.026 * S, matIron, { parent: rudderPivot, embed: 0.03 * S });
    const rudderBladePts = [[0, -0.22 * S], [0, 0.24 * S], [-0.30 * S, 0.18 * S], [-0.26 * S, -0.20 * S]];
    const rudderGeo = makeBeveledExtrude(rudderBladePts, 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.018 * S });
    rudderPivot.add(rudderStock, makeMesh('rudder_blade', rudderGeo, matHullLower));
    rudderGeo.dispose();

    const hatchCoaming = makeMesh('fish_hold_coaming', makeRecessedPanel(0.96 * S, 0.14 * S, 0.88 * S, 0.06 * S, 0.06 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    hatchCoaming.position.set(0, L.deckY + 0.09 * S, -L.halfL * 0.38);
    const hatchCover = makeMesh('fish_hold_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.06 * S, 0.76 * S, 0.012 * S, 2, 2.4)), matWoodDark);
    hatchCover.position.set(0, L.deckY + 0.155 * S, -L.halfL * 0.38);
    const hatchRingGeo = new THREE.TorusGeometry(0.055 * S, 0.012 * S, 6, 12);
    hatchRingGeo.rotateX(Math.PI * 0.5);
    const hatchRing = makeMesh('fish_hold_ring', hatchRingGeo, matBrass);
    hatchRing.position.set(0, L.deckY + 0.19 * S, -L.halfL * 0.38 - 0.24 * S);
    chassisPivot.add(hatchCoaming, hatchCover, hatchRing);
    hatchRingGeo.dispose();

    for (const [bx, bz, tag] of [
        [0.86 * S, -L.halfL + 0.24 * S, 'aft_l'],
        [-0.86 * S, -L.halfL + 0.24 * S, 'aft_r'],
        [0.42 * S, L.halfL * 0.72, 'bow_l'],
        [-0.42 * S, L.halfL * 0.72, 'bow_r']
    ]) {
        const by = bz > 0 ? L.deckY + 0.24 * S : L.gunwaleTopY;
        const post = makeMesh(`bollard_post_${tag}`, makeLatheProfile([[0, 0], [0.05 * S, 0], [0.042 * S, 0.14 * S], [0, 0.14 * S]], 8), matIron);
        post.position.set(bx, by - 0.02 * S, bz);
        const cross = makeMesh(`bollard_cross_${tag}`, makeRoundedBox(0.18 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.4), matIron);
        cross.position.set(bx, by + 0.095 * S, bz);
        chassisPivot.add(post, cross);
    }

    const railPts = [
        [0.92 * S, L.gunwaleTopY + 0.30 * S, L.cabinFrontZ + 0.04 * S],
        [0.64 * S, L.gunwaleTopY + 0.42 * S, L.halfL * 0.74],
        [0, L.gunwaleTopY + 0.54 * S, L.halfL - 0.06 * S],
        [-0.64 * S, L.gunwaleTopY + 0.42 * S, L.halfL * 0.74],
        [-0.92 * S, L.gunwaleTopY + 0.30 * S, L.cabinFrontZ + 0.04 * S]
    ];
    const pulpitGeo = makeTaperedTube(railPts, 0.022 * S, 16, 8);
    chassisPivot.add(makeMesh('bow_pulpit_rail', pulpitGeo, matSteel));
    pulpitGeo.dispose();
    for (const [idx, rp] of railPts.entries()) {
        makeStrutBetween(`bow_stanchion_${idx + 1}`, [rp[0], rp[1] - 0.34 * S, rp[2]], rp, 0.016 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
    }

    const anchorWinch = makeMesh('bow_anchor_windlass', makeRoundedBox(0.32 * S, 0.24 * S, 0.26 * S, 0.022 * S, 2, 2.4), matIron);
    anchorWinch.position.set(0, L.deckY + 0.34 * S, L.halfL * 0.68);
    const anchorPts = [[0, 0.26 * S], [0.03 * S, 0.26 * S], [0.035 * S, -0.08 * S], [0.18 * S, 0.02 * S], [0.14 * S, -0.06 * S], [0, -0.18 * S], [-0.14 * S, -0.06 * S], [-0.18 * S, 0.02 * S], [-0.035 * S, -0.08 * S], [-0.03 * S, 0.26 * S]];
    const anchorGeo = makeBeveledExtrude(anchorPts, 0.036 * S, 0.008 * S, { cornerRadius: 0.008 * S });
    const anchorMesh = makeMesh('bow_anchor', anchorGeo, matIron);
    anchorMesh.position.set(-0.46 * S, L.deckY + 0.08 * S, L.halfL * 0.76);
    anchorMesh.rotation.set(0.18, -0.62, 0.14);
    chassisPivot.add(anchorWinch, anchorMesh);
    anchorGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(0.18 * S, 0.048 * S, 8, 16);
    coilGeo.rotateX(Math.PI * 0.5);
    const ropeCoil = makeMesh('bow_mooring_coil', coilGeo, matRope);
    ropeCoil.position.set(0.38 * S, L.deckY + 0.22 * S, L.halfL * 0.58);
    chassisPivot.add(ropeCoil);
    coilGeo.dispose();

    let boomHostForSocket = chassisPivot;
    let clawTipPos = [0, L.deckY + 1.40 * S, -L.halfL + 0.20 * S];

    if (L.hasFishingRig) {
        const gantryTopY = L.deckY + 1.88 * S;
        makeStrutBetween('gantry_leg_l', [0.84 * S, L.deckY + 0.02 * S, L.gantryZ], [0.64 * S, gantryTopY, L.gantryZ - 0.16 * S], [0.052 * S, 0.042 * S], matSteel, { parent: chassisPivot, embed: 0.03 * S });
        makeStrutBetween('gantry_leg_r', [-0.84 * S, L.deckY + 0.02 * S, L.gantryZ], [-0.64 * S, gantryTopY, L.gantryZ - 0.16 * S], [0.052 * S, 0.042 * S], matSteel, { parent: chassisPivot, embed: 0.03 * S });
        makeStrutBetween('gantry_crossbar', [0.68 * S, gantryTopY, L.gantryZ - 0.16 * S], [-0.68 * S, gantryTopY, L.gantryZ - 0.16 * S], 0.044 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });

        const derrickPivot = markNamedPart(mountPivotAtLocal('derrick_boom_pivot', chassisPivot, [0, gantryTopY - 0.04 * S, L.gantryZ - 0.16 * S], {
            role: 'boom_luff', axes: ['x'], limitsDeg: { x: [-45, 15] }
        }));
        const derrickHost = makeOffsetGroup(derrickPivot, 'derrick_boom_offset', { rot: [-0.22 - openAmount * 0.36, 0, 0] });
        const boomLen = 1.24 * S;
        makeStrutBetween('derrick_boom_arm', [0, 0, 0], [0, 0.14 * S, -boomLen], [0.042 * S, 0.032 * S], matBuoy, { parent: derrickHost, embed: 0.02 * S });
        const pulleyBlock = makeMesh('derrick_pulley_block', makeRoundedBox(0.12 * S, 0.18 * S, 0.12 * S, 0.02 * S, 1, 2.4), matIron);
        pulleyBlock.position.set(0, 0.02 * S, -boomLen + 0.06 * S);
        derrickHost.add(pulleyBlock);
        boomHostForSocket = derrickHost;
        clawTipPos = [0, -0.10 * S, -boomLen + 0.06 * S];

        const winchBase = makeMesh('deck_winch_base', makeRoundedBox(0.42 * S, 0.24 * S, 0.38 * S, 0.02 * S, 2, 2.4), matIron);
        winchBase.position.set(-0.62 * S, L.deckY + 0.14 * S, -L.halfL * 0.28);
        const drumGeo = makeLatheProfile([[0, -0.16 * S], [0.16 * S, -0.16 * S], [0.16 * S, -0.12 * S], [0.11 * S, -0.12 * S], [0.11 * S, 0.12 * S], [0.16 * S, 0.12 * S], [0.16 * S, 0.16 * S], [0, 0.16 * S]], 12);
        drumGeo.rotateZ(Math.PI * 0.5);
        const winchDrum = makeMesh('deck_winch_drum', drumGeo, matRope);
        winchDrum.position.set(-0.62 * S, L.deckY + 0.34 * S, -L.halfL * 0.28);
        chassisPivot.add(winchBase, winchDrum);
        drumGeo.dispose();

        const netPts = [
            [-0.78 * S, L.deckY + 0.18 * S, -L.halfL + 0.30 * S],
            [-0.36 * S, L.deckY + 0.22 * S, -L.halfL + 0.28 * S],
            [-0.12 * S, L.deckY + 0.16 * S, -L.halfL + 0.52 * S]
        ];
        const netGeo = makeTaperedTube(netPts, [0.14 * S, 0.18 * S, 0.13 * S], 12, 8);
        chassisPivot.add(makeMesh('stern_fishing_net', netGeo, matNet));
        netGeo.dispose();

        const crateGeo = makeRecessedPanel(0.48 * S, 0.28 * S, 0.34 * S, 0.036 * S, 0.18 * S, 0.012 * S, { upAxis: '+y' });
        for (const [idx, cx, cy, cz, yaw] of [
            [1, 0.62 * S, L.deckY + 0.17 * S, -L.halfL * 0.32, (rand() - 0.5) * 0.16],
            [2, 0.62 * S, L.deckY + 0.45 * S, -L.halfL * 0.32, (rand() - 0.5) * 0.20],
            [3, 0.56 * S, L.deckY + 0.17 * S, -L.halfL * 0.72, (rand() - 0.5) * 0.18]
        ]) {
            const crate = makeMesh(`fish_crate_${idx}`, crateGeo, idx === 2 ? matBuoy : matCrate);
            crate.position.set(cx, cy, cz);
            crate.rotation.y = yaw;
            chassisPivot.add(crate);
        }
        crateGeo.dispose();
    }

    addSocket('driver_seat', chassisPivot, [-0.22 * S, L.deckY + 0.46 * S, cabinCenterZ - 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', boomHostForSocket, clawTipPos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_boat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_boat_wheelhouse', type: 'box', parentNode: chassisPivot,
        center: [0, L.deckY + L.cabinH * 0.5, cabinCenterZ],
        halfExtents: [L.cabinW * 0.52, L.cabinH * 0.52, cabinLen * 0.54],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            hullLength: Number(L.hullLength.toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4)),
            draftDepth: Number(L.waterlineY.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}