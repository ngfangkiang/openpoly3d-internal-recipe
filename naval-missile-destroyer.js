// Asset: naval_missile_destroyer | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Stealth guided-missile destroyer with lofted two-tone hull, 127mm rotary turret, VLS cells,
// open-pillar glazed bridge, spinning radar mast, recessed helipad hangar, and twin props/rudders.

export const meta = {
    id: 'naval_missile_destroyer',
    name: 'Naval Missile Destroyer',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotating_turret', 'openable_hangar'],
    sceneTags: ['naval', 'destroyer', 'warship', 'military', 'ship', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fleet_gray', options: ['fleet_gray', 'arctic_dazzle', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 9.6, min: 8.2, max: 11.2, step: 0.5 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fleet Gray Standard', values: { colorway: 'fleet_gray', accentColor: '', hullLength: 9.6, hasMissilePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Frigate Escort', values: { colorway: 'arctic_dazzle', accentColor: '', hullLength: 8.2, hasMissilePods: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Cruiser Hangar Open', values: { colorway: 'fleet_gray', accentColor: '', hullLength: 11.2, hasMissilePods: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Stealth Patrol', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', hullLength: 9.8, hasMissilePods: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Recon Open', values: { colorway: 'arctic_dazzle', accentColor: '#FF9E2C', hullLength: 10.2, hasMissilePods: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['naval_patrol_helicopter', 'harbor_radar_tower', 'amphibious_assault_craft', 'stealth_missile_frigate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fleet_gray', 'arctic_dazzle', 'stealth_obsidian'], 'fleet_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 8.2, 11.2, 9.6);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasMissilePods, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fleet_gray: { hull: '#788492', lower: '#9E3434', deck: '#3E454F', trim: '#2E343D', radome: '#DCE3EA', light: '#FF9E2C' },
        arctic_dazzle: { hull: '#C4D0DC', lower: '#A8383B', deck: '#475361', trim: '#2A333E', radome: '#EEF5FB', light: '#00E5FF' },
        stealth_obsidian: { hull: '#3C434E', lower: '#7B282C', deck: '#252A32', trim: '#1B1F26', radome: '#8F9AA8', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.fleet_gray;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beam: 1.88 * S,
        halfB: 0.94 * S,
        keelY: 0.06 * S,
        waterlineY: 0.44 * S,
        deckY: 0.96 * S,
        bowSheerY: 1.16 * S,
        draftH: 0.38 * S,
        rProp: 0.14 * S,
        propX: 0.34 * S,
        propY: 0.24 * S,
        propZ: -hullLength * 0.415 * S,
        rudderZ: -hullLength * 0.462 * S,
        bridgeZ: hullLength * 0.04 * S,
        vlsZ: hullLength * 0.04 * S + 0.94 * S,
        turretZ: hullLength * 0.04 * S + 1.98 * S,
        bridgeBaseY: 0.94 * S,
        bridgeH: 0.72 * S,
        wheelhouseY: 1.65 * S,
        wheelhouseH: 0.40 * S,
        mastBaseY: 2.04 * S,
        mastH: 1.06 * S,
        funnelZ: hullLength * 0.04 * S - 1.18 * S,
        hangarZ: -hullLength * 0.255 * S,
        hangarW: 1.24 * S,
        hangarH: 0.64 * S,
        hangarD: 1.08 * S,
        helipadZ: -hullLength * 0.398 * S,
        helipadW: 1.34 * S,
        helipadD: Math.max(1.24, hullLength * 0.155) * S,
        rBarrel: 0.046 * S,
        barrelLen: 0.92 * S,
        recoilStroke: 0.16 * S,
        rDome: 0.135 * S,
        hangarDoorSlideH: 0.40 * S
    });

    const matHull = makeMat('mat_ship_hull', 'primary_surface', { color: pal.hull, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.36, microKind: 'panel_lines', weathering: 'subtle' });
    const matLower = makeMat('mat_ship_lower', 'secondary_trim', { color: pal.lower, roughness: 0.76, metalness: 0.04, microKind: 'metal', weathering: 'subtle' });
    const matDeck = makeMat('mat_ship_deck', 'secondary_trim', { color: pal.deck, roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matTrim = makeMat('mat_ship_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.12, microKind: 'metal' });
    const matSteel = makeMat('mat_ship_steel', 'metal_hardware', { color: '#58626E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matBronze = makeMat('mat_ship_bronze', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRadome = makeMat('mat_ship_radome', 'cloth_accent', { color: pal.radome, roughness: 0.44, metalness: 0.04 });
    const matRhib = makeMat('mat_ship_rhib', 'cloth_accent', { color: '#E0532C', roughness: 0.48, metalness: 0.04 });
    const matGlass = makeMat('mat_ship_glass', 'glass_clear', { color: '#7AC4E8', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matAccentLight = makeMat('mat_ship_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.24, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.06,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.28, nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const matHelipadDecal = makeCanvasDecal('decal_helipad_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 210px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', w * 0.5, h * 0.51, w * 0.45);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(w * 0.485, 36, w * 0.03, 76);
        ctx.fillRect(w * 0.485, h - 112, w * 0.03, 76);
    }, { width: 512, height: 512, roughness: 0.82 });

    const matPennantDecal = makeCanvasDecal('decal_pennant_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 30, 0.35)';
        ctx.fillRect(28, 36, w - 56, h - 72);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 8;
        ctx.strokeRect(28, 36, w - 56, h - 72);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DDG-07', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.62 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fleet_gray;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_lower) matByName.mat_ship_lower.color.set(p.lower);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_trim) matByName.mat_ship_trim.color.set(p.trim);
        if (matByName.mat_ship_radome) matByName.mat_ship_radome.color.set(p.radome);
        if (matByName.mat_ship_light) {
            matByName.mat_ship_light.color.set(lx);
            setDayEmissive(matByName.mat_ship_light, lx, 0.24);
            setNightEmissive(matByName.mat_ship_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-8, 8] }
    }));

    function makeHullSection(halfBot, halfChine, halfTop, yBot, yChine, yTop) {
        const camber = (yTop - yBot) * 0.04;
        return [
            [0, yBot],
            [halfBot, yBot + (yChine - yBot) * 0.28],
            [halfChine, yChine],
            [halfTop, yTop],
            [0, yTop + camber],
            [-halfTop, yTop],
            [-halfChine, yChine],
            [-halfBot, yBot + (yChine - yBot) * 0.28]
        ];
    }

    const hullStops = [
        { t: 0.00, z: -L.halfL, wBot: 0.44, wMid: 0.72, wTop: 0.78, sheer: 0.00 },
        { t: 0.14, z: -L.halfL * 0.74, wBot: 0.58, wMid: 0.88, wTop: 0.92, sheer: 0.00 },
        { t: 0.34, z: -L.halfL * 0.34, wBot: 0.72, wMid: 0.98, wTop: 1.00, sheer: 0.00 },
        { t: 0.56, z: L.halfL * 0.10, wBot: 0.72, wMid: 0.98, wTop: 1.00, sheer: 0.01 },
        { t: 0.74, z: L.halfL * 0.48, wBot: 0.48, wMid: 0.74, wTop: 0.84, sheer: 0.06 },
        { t: 0.88, z: L.halfL * 0.78, wBot: 0.20, wMid: 0.38, wTop: 0.52, sheer: 0.13 },
        { t: 1.00, z: L.halfL, wBot: 0.025, wMid: 0.04, wTop: 0.055, sheer: 0.20 }
    ];

    const lowerPts = hullStops.map(st => [0, 0, st.z]);
    const lowerStations = hullStops.map(st => ({
        t: st.t,
        profile: makeHullSection(
            L.halfB * st.wBot * 0.68,
            L.halfB * st.wMid * 0.90,
            L.halfB * st.wMid * 0.94,
            L.keelY,
            L.keelY + L.draftH * 0.55,
            L.waterlineY
        )
    }));
    const hullLowerGeo = makeLoftSurface(lowerPts, lowerStations, {
        tubularSeg: 16, radialSeg: 8, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    chassisPivot.add(markNamedPart(makeMesh('hull_lower_red', hullLowerGeo, matLower)));
    hullLowerGeo.dispose();

    const upperStations = hullStops.map(st => {
        const yTop = L.deckY + st.sheer * S;
        const yChine = L.waterlineY + (yTop - L.waterlineY) * 0.56;
        return {
            t: st.t,
            profile: makeHullSection(
                L.halfB * st.wMid * 0.955,
                L.halfB * st.wMid * 0.99,
                L.halfB * st.wTop,
                L.waterlineY - 0.01 * S,
                yChine,
                yTop
            )
        };
    });
    const hullUpperGeo = makeLoftSurface(lowerPts, upperStations, {
        tubularSeg: 18, radialSeg: 8, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const hullUpperMesh = markNamedPart(makeMesh('hull_upper_gray', hullUpperGeo, matHull));
    chassisPivot.add(hullUpperMesh);
    hullUpperGeo.dispose();

    const bootStations = hullStops.map(st => ({
        t: st.t,
        profile: makeHullSection(
            L.halfB * st.wMid * 0.962,
            L.halfB * st.wMid * 0.972,
            L.halfB * st.wMid * 0.968,
            L.waterlineY - 0.032 * S,
            L.waterlineY + 0.005 * S,
            L.waterlineY + 0.042 * S
        )
    }));
    const bootGeo = makeLoftSurface(lowerPts, bootStations, {
        tubularSeg: 16, radialSeg: 8, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    chassisPivot.add(makeMesh('waterline_boot_stripe', bootGeo, matTrim));
    bootGeo.dispose();

    const deckStations = hullStops.map(st => {
        const yBase = L.deckY + st.sheer * S - 0.008 * S;
        const inset = Math.max(0.02 * S, L.halfB * st.wTop - 0.065 * S);
        return {
            t: st.t,
            profile: makeHullSection(inset, inset, inset * 0.96, yBase, yBase + 0.018 * S, yBase + 0.032 * S)
        };
    });
    const deckGeo = makeLoftSurface(lowerPts, deckStations, {
        tubularSeg: 16, radialSeg: 8, closed: true, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    chassisPivot.add(markNamedPart(makeMesh('weather_deck_nonskid', deckGeo, matDeck)));
    deckGeo.dispose();

    const sonarGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0.04 * S], [0.18 * S, 0.22 * S], [0.13 * S, 0.46 * S], [0.05 * S, 0.62 * S], [0, 0.66 * S]
    ], 12);
    sonarGeo.rotateX(Math.PI * 0.5);
    const sonarDome = makeMesh('bow_sonar_dome', sonarGeo, matLower);
    sonarDome.position.set(0, L.keelY + 0.16 * S, L.halfL - 0.44 * S);
    chassisPivot.add(sonarDome);
    sonarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bilgeKeel = makeMesh(`bilge_keel_${tag}`, makeRoundedBox(0.055 * S, 0.095 * S, L.length * 0.34, 0.012 * S, 1, 2.5), matLower);
        bilgeKeel.position.set(sgn * L.halfB * 0.68, L.keelY + 0.11 * S, -L.halfL * 0.06);
        bilgeKeel.rotation.z = sgn * 0.42;
        chassisPivot.add(bilgeKeel);

        const skeg = makeMesh(`shaft_skeg_${tag}`, makeRoundedBox(0.06 * S, 0.18 * S, 0.48 * S, 0.012 * S, 1, 2.5), matLower);
        skeg.position.set(sgn * L.propX, L.propY + 0.08 * S, L.propZ + 0.34 * S);
        chassisPivot.add(skeg);

        makeStrutBetween(`prop_shaft_${tag}`, [sgn * L.propX * 0.72, L.propY + 0.16 * S, L.propZ + 0.92 * S], [sgn * L.propX, L.propY, L.propZ], 0.032 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`shaft_vstrut_a_${tag}`, [sgn * (L.propX + 0.18 * S), L.waterlineY - 0.02 * S, L.propZ + 0.12 * S], [sgn * L.propX, L.propY, L.propZ + 0.08 * S], 0.022 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`shaft_vstrut_b_${tag}`, [sgn * (L.propX - 0.14 * S), L.waterlineY - 0.02 * S, L.propZ + 0.12 * S], [sgn * L.propX, L.propY, L.propZ + 0.08 * S], 0.022 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });

        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${tag}_pivot`, chassisPivot, [sgn * L.propX, L.propY, L.propZ], {
            role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 110, spinAxis: 'z' }
        }));
        const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.048 * S, -0.04 * S], [0.048 * S, 0.04 * S], [0.022 * S, 0.08 * S], [0, 0.09 * S]], 10);
        hubGeo.rotateX(-Math.PI * 0.5);
        propPivot.add(makeMesh(`prop_hub_${tag}`, hubGeo, matBronze));
        hubGeo.dispose();
        const bladePts = [[0, 0], [0.042 * S, 0.035 * S], [0.052 * S, L.rProp * 0.78], [0.024 * S, L.rProp], [-0.024 * S, L.rProp], [-0.044 * S, L.rProp * 0.62], [-0.026 * S, 0.02 * S]];
        const bladeGeo = makeBeveledExtrude(bladePts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
        for (let b = 0; b < 5; b++) {
            const ang = (b / 5) * Math.PI * 2;
            const holder = makeGroup(`prop_blade_h_${tag}_${b}`);
            holder.rotation.z = ang;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, bladeGeo, matBronze);
            blade.rotation.y = sgn * 0.42;
            holder.add(blade);
            propPivot.add(holder);
        }
        bladeGeo.dispose();

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [sgn * L.propX, L.waterlineY - 0.04 * S, L.rudderZ], {
            role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudderGeo = makeBeveledExtrude([
            [-0.11 * S, 0], [0.09 * S, 0], [0.07 * S, -0.26 * S], [-0.14 * S, -0.24 * S]
        ], 0.032 * S, 0.007 * S, { axis: 'x', bevelSegments: 1 });
        rudderPivot.add(makeMesh(`rudder_blade_${tag}`, rudderGeo, matLower));
        rudderGeo.dispose();

        const anchorPocket = makeMesh(`hawse_pocket_${tag}`, makeRecessedPanel(0.06 * S, 0.14 * S, 0.18 * S, 0.02 * S, 0.03 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        anchorPocket.position.set(sgn * L.halfB * 0.56, L.deckY - 0.14 * S, L.halfL * 0.72);
        anchorPocket.rotation.y = -sgn * 0.34;
        chassisPivot.add(anchorPocket);

        const capstanGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.04 * S], [0.042 * S, 0.08 * S], [0.058 * S, 0.12 * S], [0, 0.125 * S]], 10);
        const capstan = makeMesh(`anchor_capstan_${tag}`, capstanGeo, matSteel);
        capstan.position.set(sgn * 0.22 * S, L.deckY + 0.08 * S, L.halfL * 0.68);
        chassisPivot.add(capstan);
        capstanGeo.dispose();
    }

    const waveBreakPts = [[-0.52 * S, 0], [0, 0.28 * S], [0.52 * S, 0], [0.46 * S, -0.05 * S], [0, 0.20 * S], [-0.46 * S, -0.05 * S]];
    const waveBreakGeo = makeBeveledExtrude(waveBreakPts, 0.16 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 });
    const waveBreaker = makeMesh('bow_wavebreaker', waveBreakGeo, matHull);
    waveBreaker.position.set(0, L.deckY + 0.05 * S, L.turretZ + 0.56 * S);
    chassisPivot.add(waveBreaker);
    waveBreakGeo.dispose();

    const barbetteGeo = makeLatheProfile([[0, 0], [0.36 * S, 0], [0.34 * S, 0.18 * S], [0.30 * S, 0.21 * S], [0, 0.21 * S]], 16);
    const barbette = markNamedPart(makeMesh('gun_barbette', barbetteGeo, matHull));
    barbette.position.set(0, L.deckY - 0.01 * S, L.turretZ);
    chassisPivot.add(barbette);
    barbetteGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.deckY + 0.20 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-145, 145] }
    }));
    const cupolaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.36 * S, 0.72 * S, 0.045 * S, { segments: 2, smoothness: 2.4, taper: 0.74 }));
    const cupola = makeMesh('gun_stealth_cupola', cupolaGeo, matHull);
    cupola.position.set(0, 0.18 * S, -0.04 * S);
    const gunPort = makeMesh('gun_mantlet_recess', makeRecessedPanel(0.22 * S, 0.18 * S, 0.08 * S, 0.025 * S, 0.04 * S, 0.008 * S), matTrim);
    gunPort.position.set(0, 0.20 * S, 0.29 * S);
    const turretOptic = makeMesh('gun_optic_sensor', makeRoundedBox(0.11 * S, 0.09 * S, 0.12 * S, 0.015 * S, 1, 2.4), matTrim);
    turretOptic.position.set(0.16 * S, 0.39 * S, 0.02 * S);
    turretPivot.add(cupola, gunPort, turretOptic);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, 0.20 * S, 0.26 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 6] }
    }));
    const mantletGeo = makeLatheProfile([[0, -0.09 * S], [0.085 * S, -0.08 * S], [0.085 * S, 0.08 * S], [0, 0.09 * S]], 12);
    mantletGeo.rotateZ(Math.PI * 0.5);
    barrelPitchPivot.add(makeMesh('gun_mantlet_drum', mantletGeo, matSteel));
    mantletGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.38, 0.26 * S],
        [L.rBarrel * 1.08, 0.28 * S], [L.rBarrel * 0.96, L.barrelLen * 0.68],
        [L.rBarrel * 1.24, L.barrelLen * 0.70], [L.rBarrel * 1.24, L.barrelLen * 0.78],
        [L.rBarrel * 0.88, L.barrelLen * 0.80], [L.rBarrel * 0.82, L.barrelLen - 0.06 * S],
        [L.rBarrel * 1.12, L.barrelLen - 0.05 * S], [L.rBarrel * 1.12, L.barrelLen], [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(markNamedPart(makeMesh('gun_main_barrel', barrelGeo, matSteel)));
    barrelGeo.dispose();

    const vlsBase = markNamedPart(makeMesh('vls_deckhouse', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.26 * S, 0.92 * S, 0.03 * S, { segments: 2, smoothness: 2.4, taper: 0.90 })), matHull));
    vlsBase.position.set(0, L.deckY + 0.12 * S, L.vlsZ);
    const vlsWell = makeMesh('vls_cell_frame', makeRecessedPanel(0.96 * S, 0.08 * S, 0.72 * S, 0.04 * S, 0.04 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    vlsWell.position.set(0, L.deckY + 0.24 * S, L.vlsZ);
    chassisPivot.add(vlsBase, vlsWell);

    const cellGeo = makeRoundedBox(0.18 * S, 0.045 * S, 0.14 * S, 0.008 * S, 1, 2.5);
    for (let ix = 0; ix < 4; ix++) {
        for (let iz = 0; iz < 4; iz++) {
            const cell = makeMesh(`vls_hatch_${ix}_${iz}`, cellGeo, matSteel);
            cell.position.set((-0.315 + ix * 0.21) * S, L.deckY + 0.265 * S, L.vlsZ + (-0.23 + iz * 0.153) * S);
            chassisPivot.add(cell);
        }
    }
    cellGeo.dispose();

    const bridgeLower = markNamedPart(makeMesh('bridge_superstructure', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, L.bridgeH, 1.24 * S, 0.05 * S, { segments: 2, smoothness: 2.3, taper: 0.84 })), matHull));
    bridgeLower.position.set(0, L.bridgeBaseY + L.bridgeH * 0.5, L.bridgeZ);
    chassisPivot.add(bridgeLower);

    mountSurfaceDecal('decal_pennant_l', bridgeLower, matPennantDecal, [0.76 * S, 0.34 * S], { face: '+x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_pennant_r', bridgeLower, matPennantDecal, [0.76 * S, 0.34 * S], { face: '-x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, conformToSurface: 'auto' });

    const aegisOct = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        aegisOct.push([Math.cos(a) * 0.18 * S, Math.sin(a) * 0.18 * S]);
    }
    const aegisGeo = makeBeveledExtrude(aegisOct, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    for (const [tag, px, pz, ry] of [
        ['fl', 0.44 * S, L.bridgeZ + 0.54 * S, 0.46],
        ['fr', -0.44 * S, L.bridgeZ + 0.54 * S, -0.46],
        ['rl', 0.48 * S, L.bridgeZ - 0.52 * S, Math.PI - 0.42],
        ['rr', -0.48 * S, L.bridgeZ - 0.52 * S, -Math.PI + 0.42]
    ]) {
        const panel = makeMesh(`aegis_radar_${tag}`, aegisGeo, matTrim);
        panel.position.set(px, L.bridgeBaseY + L.bridgeH * 0.60, pz);
        panel.rotation.y = ry;
        panel.rotation.x = -0.14;
        chassisPivot.add(panel);
    }
    aegisGeo.dispose();

    const whFloor = makeMesh('wheelhouse_floor', makeRoundedBox(1.12 * S, 0.08 * S, 0.94 * S, 0.02 * S, 1, 2.5), matTrim);
    whFloor.position.set(0, L.wheelhouseY + 0.03 * S, L.bridgeZ + 0.04 * S);
    whFloor.userData.aoOccluder = false;
    const whRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.10 * S, 1.02 * S, 0.028 * S, 2, 2.4)), matHull));
    whRoof.position.set(0, L.wheelhouseY + L.wheelhouseH, L.bridgeZ + 0.04 * S);
    const whRearWall = makeMesh('wheelhouse_rear_wall', makeRoundedBox(1.06 * S, L.wheelhouseH - 0.04 * S, 0.14 * S, 0.02 * S, 1, 2.5), matHull);
    whRearWall.position.set(0, L.wheelhouseY + L.wheelhouseH * 0.5, L.bridgeZ - 0.36 * S);
    const whConsole = makeMesh('wheelhouse_helm_console', makeRoundedBox(0.76 * S, 0.16 * S, 0.22 * S, 0.02 * S, 1, 2.5), matTrim);
    whConsole.position.set(0, L.wheelhouseY + 0.14 * S, L.bridgeZ + 0.28 * S);
    whConsole.userData.aoOccluder = false;
    const whGlow = makeMesh('wheelhouse_console_glow', makeRoundedBox(0.62 * S, 0.045 * S, 0.08 * S, 0.008 * S, 1, 2.5), matAccentLight, false);
    whGlow.position.set(0, L.wheelhouseY + 0.225 * S, L.bridgeZ + 0.26 * S);
    chassisPivot.add(whFloor, whRoof, whRearWall, whConsole, whGlow);

    const whGlassFront = makeMesh('wheelhouse_glass_front', makeRoundedBox(0.98 * S, L.wheelhouseH - 0.10 * S, 0.024 * S, 0.006 * S, 1, 2.5), matGlass, false);
    whGlassFront.position.set(0, L.wheelhouseY + L.wheelhouseH * 0.51, L.bridgeZ + 0.45 * S);
    whGlassFront.rotation.x = 0.18;
    whGlassFront.userData.aoOccluder = false;
    chassisPivot.add(whGlassFront);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const whGlassSide = makeMesh(`wheelhouse_glass_${tag}`, makeRoundedBox(0.024 * S, L.wheelhouseH - 0.10 * S, 0.72 * S, 0.006 * S, 1, 2.5), matGlass, false);
        whGlassSide.position.set(sgn * 0.51 * S, L.wheelhouseY + L.wheelhouseH * 0.51, L.bridgeZ + 0.06 * S);
        whGlassSide.userData.aoOccluder = false;
        chassisPivot.add(whGlassSide);

        makeStrutBetween(`wh_pillar_f_${tag}`, [sgn * 0.50 * S, L.wheelhouseY + 0.04 * S, L.bridgeZ + 0.42 * S], [sgn * 0.51 * S, L.wheelhouseY + L.wheelhouseH - 0.02 * S, L.bridgeZ + 0.48 * S], 0.026 * S, matTrim, { parent: chassisPivot, embed: 0.02 * S });
        makeStrutBetween(`wh_pillar_m_${tag}`, [sgn * 0.51 * S, L.wheelhouseY + 0.04 * S, L.bridgeZ + 0.05 * S], [sgn * 0.51 * S, L.wheelhouseY + L.wheelhouseH - 0.02 * S, L.bridgeZ + 0.05 * S], 0.024 * S, matTrim, { parent: chassisPivot, embed: 0.02 * S });

        const bridgeWing = makeMesh(`bridge_wing_${tag}`, makeRoundedBox(0.42 * S, 0.16 * S, 0.44 * S, 0.02 * S, 1, 2.5), matHull);
        bridgeWing.position.set(sgn * 0.74 * S, L.wheelhouseY + 0.06 * S, L.bridgeZ + 0.14 * S);
        const navLens = makeMesh(`nav_light_${tag}`, makeRoundedBox(0.08 * S, 0.07 * S, 0.10 * S, 0.015 * S, 1, 2.5), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * 0.94 * S, L.wheelhouseY + 0.11 * S, L.bridgeZ + 0.24 * S);
        chassisPivot.add(bridgeWing, navLens);
    }

    const mastTower = markNamedPart(makeMesh('integrated_stealth_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.mastH, 0.58 * S, 0.04 * S, { segments: 2, smoothness: 2.3, taper: 0.36 })), matHull));
    mastTower.position.set(0, L.mastBaseY + L.mastH * 0.5, L.bridgeZ - 0.12 * S);
    const mastSpireGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.028 * S, 0.48 * S], [0.014 * S, 0.62 * S], [0, 0.64 * S]], 10);
    const mastSpire = makeMesh('mast_top_spire', mastSpireGeo, matSteel);
    mastSpire.position.set(0, L.mastBaseY + L.mastH - 0.04 * S, L.bridgeZ - 0.12 * S);
    const mastBeacon = makeMesh('mast_beacon_light', makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0 }), matAccentLight, false);
    mastBeacon.position.set(0, L.mastBaseY + L.mastH + 0.60 * S, L.bridgeZ - 0.12 * S);
    chassisPivot.add(mastTower, mastSpire, mastBeacon);
    mastSpireGeo.dispose();

    const yardY = L.mastBaseY + L.mastH * 0.66;
    makeStrutBetween('mast_yardarm_bar', [-0.62 * S, yardY, L.bridgeZ - 0.12 * S], [0.62 * S, yardY, L.bridgeZ - 0.12 * S], 0.024 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`mast_stay_${tag}`, [sgn * 0.48 * S, L.wheelhouseY + L.wheelhouseH, L.bridgeZ - 0.36 * S], [sgn * 0.16 * S, L.mastBaseY + L.mastH * 0.82, L.bridgeZ - 0.12 * S], 0.016 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
        const domePed = makeMesh(`satcom_ped_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
        domePed.position.set(sgn * 0.38 * S, L.wheelhouseY + L.wheelhouseH + 0.08 * S, L.bridgeZ - 0.24 * S);
        const dome = makeMesh(`satcom_radome_${tag}`, makeSmoothBlob(L.rDome, { wSeg: 12, hSeg: 10, amp: 0 }), matRadome);
        dome.position.set(sgn * 0.38 * S, L.wheelhouseY + L.wheelhouseH + 0.24 * S, L.bridgeZ - 0.24 * S);
        chassisPivot.add(domePed, dome);
    }

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_mast_pivot', chassisPivot, [0, L.mastBaseY + L.mastH + 0.02 * S, L.bridgeZ - 0.12 * S], {
        role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    }));
    const radarPedGeo = makeLatheProfile([[0, -0.02 * S], [0.09 * S, -0.02 * S], [0.07 * S, 0.10 * S], [0, 0.10 * S]], 10);
    radarPivot.add(makeMesh('radar_scanner_pedestal', radarPedGeo, matTrim));
    radarPedGeo.dispose();
    const radarBar = makeMesh('radar_scanner_array', makeRoundedBox(0.92 * S, 0.11 * S, 0.14 * S, 0.024 * S, 2, 2.5), matRadome);
    radarBar.position.set(0, 0.14 * S, 0);
    const radarStrip = makeMesh('radar_emitter_face', makeRoundedBox(0.84 * S, 0.055 * S, 0.03 * S, 0.008 * S, 1, 2.5), matTrim);
    radarStrip.position.set(0, 0.14 * S, 0.068 * S);
    radarPivot.add(radarBar, radarStrip);

    const midSpineLen = Math.max(0.8 * S, (L.bridgeZ - 0.42 * S) - (L.hangarZ + L.hangarD * 0.42));
    const midSpineZ = ((L.bridgeZ - 0.42 * S) + (L.hangarZ + L.hangarD * 0.42)) * 0.5;
    const midDeckhouse = makeMesh('midship_deckhouse', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.44 * S, midSpineLen + 0.28 * S, 0.04 * S, { segments: 2, smoothness: 2.3, taper: 0.90 })), matHull);
    midDeckhouse.position.set(0, L.deckY + 0.20 * S, midSpineZ);
    chassisPivot.add(midDeckhouse);

    const funnelBody = markNamedPart(makeMesh('stealth_exhaust_funnel', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.78 * S, 0.94 * S, 0.05 * S, { segments: 2, smoothness: 2.3, taper: 0.76 })), matHull));
    funnelBody.position.set(0, L.deckY + 0.72 * S, L.funnelZ);
    const funnelCap = makeMesh('funnel_exhaust_cap', makeRecessedPanel(0.62 * S, 0.12 * S, 0.70 * S, 0.05 * S, 0.07 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
    funnelCap.position.set(0, L.deckY + 1.12 * S, L.funnelZ);
    chassisPivot.add(funnelBody, funnelCap);

    if (hasMissilePods) {
        const tubeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.64 * S], [0.076 * S, 0.68 * S], [0, 0.68 * S]], 10);
        tubeGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podGroup = makeGroup(`missile_pod_${tag}`);
            podGroup.position.set(sgn * 0.36 * S, L.deckY + 0.54 * S, L.funnelZ - 0.62 * S);
            podGroup.rotation.y = sgn * 0.68;
            podGroup.rotation.x = -0.52;
            const podFrame = makeMesh(`missile_frame_${tag}`, makeRoundedBox(0.32 * S, 0.28 * S, 0.22 * S, 0.018 * S, 1, 2.5), matTrim);
            podFrame.position.set(0, 0, 0.22 * S);
            podGroup.add(podFrame);
            for (const [ix, ox] of [-0.078 * S, 0.078 * S].entries()) {
                for (const [iy, oy] of [-0.072 * S, 0.072 * S].entries()) {
                    const tube = makeMesh(`missile_tube_${tag}_${ix}_${iy}`, tubeGeo, matSteel);
                    tube.position.set(ox, oy, -0.08 * S);
                    podGroup.add(tube);
                }
            }
            chassisPivot.add(podGroup);
        }
        tubeGeo.dispose();
    }

    const rhibGroup = makeGroup('port_rhib_boat');
    rhibGroup.position.set(0.68 * S, L.deckY + 0.26 * S, L.funnelZ + 0.08 * S);
    const rhibHull = makeMesh('rhib_boat_hull', makeRoundedBox(0.24 * S, 0.14 * S, 0.72 * S, 0.05 * S, 2, 2.5), matRhib);
    const rhibConsole = makeMesh('rhib_boat_console', makeRoundedBox(0.11 * S, 0.10 * S, 0.14 * S, 0.015 * S, 1, 2.5), matRadome);
    rhibConsole.position.set(0, 0.10 * S, -0.06 * S);
    rhibGroup.add(rhibHull, rhibConsole);
    chassisPivot.add(rhibGroup);
    makeStrutBetween('rhib_davit_f', [0.54 * S, L.deckY + 0.42 * S, L.funnelZ + 0.32 * S], [0.72 * S, L.deckY + 0.46 * S, L.funnelZ + 0.32 * S], 0.022 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('rhib_davit_r', [0.54 * S, L.deckY + 0.42 * S, L.funnelZ - 0.16 * S], [0.72 * S, L.deckY + 0.46 * S, L.funnelZ - 0.16 * S], 0.022 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S });

    const raftGeo = makeLatheProfile([[0, -0.14 * S], [0.065 * S, -0.12 * S], [0.065 * S, 0.12 * S], [0, 0.14 * S]], 10);
    raftGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const raft = makeMesh(`stbd_liferaft_${i}`, raftGeo, matRadome);
        raft.position.set(-0.66 * S, L.deckY + 0.24 * S, L.funnelZ + (i === 0 ? 0.22 : -0.18) * S);
        chassisPivot.add(raft);
    }
    raftGeo.dispose();
    makeStrutBetween('stbd_whip_antenna', [-0.62 * S, L.deckY + 0.36 * S, L.funnelZ + 0.02 * S], [-0.94 * S, L.deckY + 1.38 * S, L.funnelZ - 0.18 * S], [0.016 * S, 0.006 * S], matSteel, { parent: chassisPivot, embed: 0.02 * S });

    const hangarBody = markNamedPart(makeMesh('aft_hangar_structure', bakeConvexEdgeHighlight(makeRoundedBox(L.hangarW, L.hangarH, L.hangarD, 0.04 * S, { segments: 2, smoothness: 2.3, taper: 0.90 })), matHull));
    hangarBody.position.set(0, L.deckY + L.hangarH * 0.5 - 0.01 * S, L.hangarZ);
    const hangarBay = makeMesh('aft_hangar_recess', makeRecessedPanel(L.hangarW * 0.66, L.hangarH * 0.78, 0.30 * S, 0.05 * S, 0.24 * S, 0.012 * S, { upAxis: '-z' }), matTrim);
    hangarBay.position.set(0, L.deckY + L.hangarH * 0.42, L.hangarZ - L.hangarD * 0.5 + 0.08 * S);
    const hangarGlow = makeMesh('hangar_bay_light', makeRoundedBox(L.hangarW * 0.44, 0.04 * S, 0.06 * S, 0.008 * S, 1, 2.5), matAccentLight, false);
    hangarGlow.position.set(0, L.deckY + L.hangarH * 0.72, L.hangarZ - L.hangarD * 0.5 + 0.04 * S);
    chassisPivot.add(hangarBody, hangarBay, hangarGlow);

    const hangarDoorPivot = markNamedPart(mountPivotAtLocal('hangar_door_pivot', chassisPivot, [0, L.deckY + L.hangarH * 0.42, L.hangarZ - L.hangarD * 0.5 - 0.012 * S], {
        role: 'hangar_door_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.hangarDoorSlideH] }, defaultOpenRatio: openAmount
    }));
    const hangarDoorOffset = makeOffsetGroup(hangarDoorPivot, 'hangar_door_offset', { pos: [0, openAmount * L.hangarDoorSlideH, 0] });
    const hangarDoorMesh = makeMesh('aft_hangar_door', makeRoundedBox(L.hangarW * 0.56, L.hangarH * 0.68, 0.036 * S, 0.008 * S, 1, 2.5), matSteel);
    hangarDoorOffset.add(hangarDoorMesh);

    const ciwsBaseGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.16 * S, 0.14 * S], [0, 0.14 * S]], 12);
    const ciwsBase = makeMesh('aft_ciws_base', ciwsBaseGeo, matTrim);
    ciwsBase.position.set(0, L.deckY + L.hangarH - 0.02 * S, L.hangarZ - 0.16 * S);
    const ciwsDomeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.22 * S], [0.08 * S, 0.30 * S], [0, 0.33 * S]], 12);
    const ciwsDome = makeMesh('aft_ciws_radome', ciwsDomeGeo, matRadome);
    ciwsDome.position.set(0, L.deckY + L.hangarH + 0.11 * S, L.hangarZ - 0.16 * S);
    const ciwsGun = makeMesh('aft_ciws_barrel', makeRoundedBox(0.055 * S, 0.055 * S, 0.28 * S, 0.012 * S, 1, 2.5), matSteel);
    ciwsGun.position.set(0, L.deckY + L.hangarH + 0.18 * S, L.hangarZ - 0.34 * S);
    chassisPivot.add(ciwsBase, ciwsDome, ciwsGun);
    ciwsBaseGeo.dispose();
    ciwsDomeGeo.dispose();

    const helipadDeck = markNamedPart(makeMesh('stern_helipad_deck', makeRoundedBox(L.helipadW, 0.034 * S, L.helipadD, 0.008 * S, 2, 2.6), matDeck));
    helipadDeck.position.set(0, L.deckY + 0.028 * S, L.helipadZ);
    chassisPivot.add(helipadDeck);
    mountSurfaceDecal('decal_helipad', helipadDeck, matHelipadDecal, null, { face: '+y', surfaceOffset: 0.005 * S, fitRatio: 0.90 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let k = 0; k < 2; k++) {
            const hz = L.helipadZ + (k === 0 ? 0.36 : -0.36) * L.helipadD;
            const padLight = makeMesh(`helipad_light_${tag}_${k}`, makeRoundedBox(0.055 * S, 0.032 * S, 0.055 * S, 0.01 * S, 1, 2.5), matAccentLight, false);
            padLight.position.set(sgn * (L.helipadW * 0.5 + 0.04 * S), L.deckY + 0.045 * S, hz);
            chassisPivot.add(padLight);
        }
    }

    addSocket('driver_seat', chassisPivot, [0, L.wheelhouseY + 0.12 * S, L.bridgeZ + 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', chassisPivot, [L.propX, L.propY, L.propZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-L.propX, L.propY, L.propZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('pintle_mount', chassisPivot, [0, L.deckY + L.hangarH + 0.02 * S, L.hangarZ + 0.24 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(hullUpperMesh, { name: 'col_ship_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({ name: 'col_ship_bridge', type: 'box', parentNode: chassisPivot, center: [0, L.bridgeBaseY + L.bridgeH * 0.72, L.bridgeZ], halfExtents: [0.72 * S, 0.62 * S, 0.66 * S], layer: 'vehicle' });
    addCollider({ name: 'col_ship_mast', type: 'box', parentNode: chassisPivot, center: [0, L.mastBaseY + L.mastH * 0.52, L.bridgeZ - 0.12 * S], halfExtents: [0.34 * S, L.mastH * 0.54, 0.34 * S], layer: 'vehicle' });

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
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4)),
            draftDepth: Number(L.draftH.toFixed(4)),
            propellerRadius: Number(L.rProp.toFixed(4))
        }
    });
}