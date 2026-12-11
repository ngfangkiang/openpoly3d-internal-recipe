// Asset: harbor_sailboat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-stylized harbor sloop sailboat with lofted wineglass hull, fin keel, glazed pilothouse, rigging & animated boom/jib/rudder/helm.

export const meta = {
    id: 'harbor_sailboat',
    name: 'Harbor Sailboat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'sailable_watercraft', 'helm_steering'],
    sceneTags: ['boat', 'sailboat', 'harbor', 'port', 'maritime', 'watercraft'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_classic', options: ['harbor_classic', 'nautical_crimson', 'nordic_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        hasCabinHouse: { type: 'boolean', group: 'structure', default: true },
        sailTrim: { type: 'number', group: 'state', default: 0.18, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Classic', values: { colorway: 'harbor_classic', accentColor: '', hullLength: 4.8, hasCabinHouse: true, sailTrim: 0.18, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Open Day-Sailer', values: { colorway: 'nordic_teal', accentColor: '', hullLength: 4.0, hasCabinHouse: false, sailTrim: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cruiser', values: { colorway: 'nautical_crimson', accentColor: '', hullLength: 5.6, hasCabinHouse: true, sailTrim: 0.6, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Watch', values: { colorway: 'harbor_classic', accentColor: '#FF9E2C', hullLength: 5.2, hasCabinHouse: true, sailTrim: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Regatta Sloop', values: { colorway: 'nautical_crimson', accentColor: '#00E5FF', hullLength: 4.4, hasCabinHouse: false, sailTrim: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['harbor_wooden_pier', 'harbor_cargo_tugboat', 'harbor_lighthouse_beacon', 'harbor_buoy_marker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_classic', 'nautical_crimson', 'nordic_teal'], 'harbor_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.0, 5.6, 4.8);
    const hasCabinHouse = options.hasCabinHouse !== undefined ? Boolean(options.hasCabinHouse) : true;
    const sailTrim = clamp(options.sailTrim, 0.0, 1.0, 0.18);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasCabinHouse, sailTrim, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_classic: {
            hull: '#EEF5FB', hullLower: '#254E7A', stripe: '#C93B4B', deck: '#B5804B',
            trimWood: '#6E4726', cabin: '#FFF6E5', sail: '#FAF4E8', sailStripe: '#2F6FD6',
            brass: '#D4A24C', steel: '#B8C4D0', iron: '#3A414A', rope: '#D8BE8C',
            buoy: '#D9433B', lantern: '#FF9E2C'
        },
        nautical_crimson: {
            hull: '#B93442', hullLower: '#2A303B', stripe: '#F5E8C7', deck: '#A87443',
            trimWood: '#5D3A1E', cabin: '#FFF6E5', sail: '#FFF9EE', sailStripe: '#C93B4B',
            brass: '#D8A852', steel: '#C0CCD8', iron: '#343A42', rope: '#DCC495',
            buoy: '#F2A538', lantern: '#FF9E2C'
        },
        nordic_teal: {
            hull: '#2E6F78', hullLower: '#243540', stripe: '#E8C56E', deck: '#B88958',
            trimWood: '#664324', cabin: '#F2F6F8', sail: '#F7F3EA', sailStripe: '#2E6F78',
            brass: '#CFA04E', steel: '#B6C4CE', iron: '#38414A', rope: '#D6BE8E',
            buoy: '#E05A47', lantern: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_classic;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const hLen = hullLength * S;
    const beam = 1.66 * S;
    const L = strictLayout({
        S,
        hullLen: hLen,
        beam,
        halfBeam: beam * 0.5,
        sternZ: -hLen * 0.46,
        bowZ: hLen * 0.54,
        keelBottomY: 0.0,
        rBulb: 0.14 * S,
        hullBottomY: 0.48 * S,
        deckY: 1.18 * S,
        bowSheerLift: 0.24 * S,
        sternSheerLift: 0.09 * S,
        cockpitW: beam * 0.66,
        cockpitLen: hLen * 0.30,
        cockpitDepth: 0.34 * S,
        cockpitCenterZ: -hLen * 0.25,
        cabinW: beam * 0.64,
        cabinH: 0.56 * S,
        cabinLen: hLen * 0.30,
        cabinCenterZ: hLen * 0.08,
        mastZ: hLen * 0.15,
        mastH: 4.35 * S,
        rMastBase: 0.068 * S,
        rMastTip: 0.032 * S,
        boomY: 1.98 * S,
        boomLen: hLen * 0.54,
        rBoom: 0.044 * S,
        spreaderY: 3.72 * S,
        spreaderHalfW: 0.56 * S,
        bowspritLen: 0.78 * S,
        rBowsprit: 0.042 * S,
        helmY: 1.48 * S,
        helmZ: -hLen * 0.33,
        rHelm: 0.28 * S,
        rudderTopY: 1.06 * S,
        rudderH: 0.94 * S,
        rudderChord: 0.34 * S,
        rPorthole: 0.105 * S,
        rBuoy: 0.23 * S,
        hasCabinHouse
    });

    const matHull = makeMat('mat_boat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.28, metalness: 0.08,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18, weathering: roleProfile.weatheringPreset
    });
    const matHullLower = makeMat('mat_boat_hull_lower', 'secondary_trim', {
        color: pal.hullLower, roughness: 0.42, metalness: 0.06
    });
    const matStripe = makeMat('mat_boat_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.32, metalness: 0.06
    });
    const matDeck = makeMat('mat_boat_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matTrimWood = makeMat('mat_boat_trim_wood', 'wood_natural', {
        color: pal.trimWood, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matCabin = makeMat('mat_boat_cabin', 'secondary_trim', {
        color: pal.cabin, roughness: 0.36, metalness: 0.04
    });
    const matSail = makeMat('mat_boat_sail', 'cloth_accent', {
        color: pal.sail, roughness: 0.84, metalness: 0.0,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matSailStripe = makeMat('mat_boat_sail_stripe', 'cloth_accent', {
        color: pal.sailStripe, roughness: 0.80, metalness: 0.0,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBrass = makeMat('mat_boat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_boat_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_boat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRope = makeMat('mat_boat_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matBuoy = makeMat('mat_boat_buoy', 'primary_surface', {
        color: pal.buoy, roughness: 0.44, metalness: 0.02
    });
    const matGlass = makeMat('mat_boat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLantern = makeMat('mat_boat_lantern', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.05,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPortLight = makeMat('mat_boat_port_light', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matStbdLight = makeMat('mat_boat_stbd_light', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.20,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_boat_cabin_glow', 'emissive_core', {
        color: '#2B3646', roughness: 0.35, metalness: 0.05,
        emissive: '#FFAE42', emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFAE42', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const decalTransomMat = makeCanvasDecal('mat_decal_transom', (ctx, w, h) => {
        ctx.fillStyle = pal.hullLower;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        drawCivilizationMotif(ctx, 112, h, 'maritime_anchor', {
            primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: true
        });
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('S.V. MARINA', w * 0.56, h * 0.38, w * 0.72);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('HARBOR PORT · 07', w * 0.56, h * 0.70, w * 0.70);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });

    const decalCompassMat = makeCanvasDecal('mat_decal_compass', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#1E2D3D', primaryColor: '#FFF6E5', accentColor: '#D4A24C', transparentBg: false
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.15 });

    const decalBowBadgeMat = makeCanvasDecal('mat_decal_bow_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.hullLower;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.74, w, h * 0.26);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HB-07', w * 0.5, h * 0.42, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.38, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_classic;
        const lx = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_hull_lower) matByName.mat_boat_hull_lower.color.set(p.hullLower);
        if (matByName.mat_boat_stripe) matByName.mat_boat_stripe.color.set(p.stripe);
        if (matByName.mat_boat_cabin) matByName.mat_boat_cabin.color.set(p.cabin);
        if (matByName.mat_boat_sail_stripe) matByName.mat_boat_sail_stripe.color.set(p.sailStripe);
        if (matByName.mat_boat_buoy) matByName.mat_boat_buoy.color.set(p.buoy);
        if (matByName.mat_boat_lantern) {
            matByName.mat_boat_lantern.color.set(lx);
            setDayEmissive(matByName.mat_boat_lantern, lx, 0.22);
            setNightEmissive(matByName.mat_boat_lantern, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-14, 14] }
    }));

    const evalHullSection = (u) => {
        const halfW = L.halfBeam * Math.pow(Math.sin(Math.pow(u, 0.72) * Math.PI * 0.88 + 0.18), 0.78);
        const sheerY = L.deckY + (u < 0.35 ? L.sternSheerLift * (1 - u / 0.35) : 0) + (u > 0.45 ? L.bowSheerLift * Math.pow((u - 0.45) / 0.55, 1.45) : 0);
        const keelY = L.hullBottomY + (u < 0.18 ? 0.16 * S * (1 - u / 0.18) : 0) + (u > 0.72 ? 0.42 * S * Math.pow((u - 0.72) / 0.28, 1.5) : 0);
        const h = Math.max(0.18 * S, sheerY - keelY);
        const w = Math.max(0.055 * S, halfW);
        return {
            z: L.sternZ + u * L.hullLen,
            sheerY,
            keelY,
            w,
            profile: [
                [0, keelY],
                [w * 0.56, keelY + h * 0.16],
                [w * 0.94, keelY + h * 0.52],
                [w, sheerY],
                [0, sheerY + 0.03 * S],
                [-w, sheerY],
                [-w * 0.94, keelY + h * 0.52],
                [-w * 0.56, keelY + h * 0.16]
            ]
        };
    };

    const uSteps = [0.0, 0.08, 0.22, 0.40, 0.58, 0.75, 0.89, 0.97, 1.0];
    const hullSections = uSteps.map(evalHullSection);
    const hullPath = hullSections.map((s) => [0, 0, s.z]);
    const hullStations = hullSections.map((s, idx) => ({ t: uSteps[idx], profile: s.profile, scaleX: 1, scaleY: 1 }));
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 20, radialSeg: 8, closed: true,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const hullMesh = markNamedPart(makeMesh('boat_hull_main', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const lowerStations = hullSections.map((s, idx) => {
        const midY = s.keelY + (s.sheerY - s.keelY) * 0.46;
        const wLow = s.w * 0.96 + 0.012 * S;
        const kY = s.keelY - 0.014 * S;
        return {
            t: uSteps[idx],
            profile: [
                [0, kY],
                [wLow * 0.58, kY + (midY - kY) * 0.34],
                [wLow, midY],
                [0, midY + 0.02 * S],
                [-wLow, midY],
                [-wLow * 0.58, kY + (midY - kY) * 0.34]
            ],
            scaleX: 1, scaleY: 1
        };
    });
    const hullLowerGeo = makeLoftSurface(hullPath, lowerStations, {
        tubularSeg: 18, radialSeg: 6, closed: true,
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    chassisPivot.add(makeMesh('boat_hull_waterline', hullLowerGeo, matHullLower));
    hullLowerGeo.dispose();

    const finKeelPts = [
        [-0.44 * S, 0.06 * S],
        [0.42 * S, 0.06 * S],
        [0.56 * S, L.hullBottomY + 0.14 * S],
        [-0.48 * S, L.hullBottomY + 0.14 * S]
    ];
    const finKeelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finKeelPts, 0.14 * S, 0.022 * S, { axis: 'x', bevelSegments: 2 }));
    const finKeel = markNamedPart(makeMesh('boat_fin_keel', finKeelGeo, matHullLower));
    finKeel.position.set(0, 0, -0.04 * S);
    chassisPivot.add(finKeel);
    finKeelGeo.dispose();

    const bulbGeo = makeLatheProfile([
        [0, -0.66 * S], [0.06 * S, -0.58 * S], [L.rBulb * 0.92, -0.32 * S],
        [L.rBulb, 0.08 * S], [L.rBulb * 0.88, 0.42 * S], [0.07 * S, 0.62 * S], [0, 0.68 * S]
    ], 14);
    bulbGeo.rotateX(Math.PI * 0.5);
    const ballastBulb = makeMesh('boat_keel_bulb', bulbGeo, matIron);
    ballastBulb.position.set(0, L.rBulb, 0.02 * S);
    chassisPivot.add(ballastBulb);
    bulbGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = hullSections.map((s) => [sgn * (s.w + 0.015 * S), s.sheerY + 0.028 * S, s.z]);
        const railGeo = makeTaperedTube(railPts, 0.042 * S, 20, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true });
        chassisPivot.add(makeMesh(`gunwale_rubrail_${tag}`, railGeo, matTrimWood));
        railGeo.dispose();

        const stripePts = hullSections.slice(1, 8).map((s) => [sgn * (s.w * 0.97 + 0.014 * S), s.sheerY - 0.15 * S, s.z]);
        const stripeGeo = makeTaperedTube(stripePts, 0.026 * S, 16, 6, { profile: 'strap', normalHint: [sgn, 0, 0], capEnds: true });
        chassisPivot.add(makeMesh(`hull_accent_stripe_${tag}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    const deckPlankPts = [
        [0, L.bowZ - 0.16 * S],
        [L.halfBeam * 0.72, L.hullLen * 0.24],
        [L.halfBeam * 0.92, -0.02 * S],
        [L.halfBeam * 0.82, L.sternZ + 0.08 * S],
        [-L.halfBeam * 0.82, L.sternZ + 0.08 * S],
        [-L.halfBeam * 0.92, -0.02 * S],
        [-L.halfBeam * 0.72, L.hullLen * 0.24]
    ];
    const deckGeo = makeBeveledExtrude(deckPlankPts, 0.06 * S, 0.012 * S, { axis: 'y', bevelSegments: 2 });
    const teakDeck = markNamedPart(makeMesh('boat_teak_deck', deckGeo, matDeck));
    teakDeck.position.set(0, L.deckY + 0.01 * S, 0);
    chassisPivot.add(teakDeck);
    deckGeo.dispose();

    const cockpitTub = makeMesh('cockpit_well', makeRecessedPanel(L.cockpitW, L.cockpitDepth, L.cockpitLen, 0.08 * S, 0.22 * S, 0.016 * S, { upAxis: '+y' }), matDeck);
    cockpitTub.position.set(0, L.deckY - L.cockpitDepth * 0.42 + 0.045 * S, L.cockpitCenterZ);
    chassisPivot.add(cockpitTub);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bench = makeMesh(`cockpit_bench_${tag}`, makeRoundedBox(0.26 * S, 0.06 * S, L.cockpitLen * 0.84, 0.014 * S, 2, 2.4), matTrimWood);
        bench.position.set(sgn * (L.cockpitW * 0.5 - 0.14 * S), L.deckY + 0.05 * S, L.cockpitCenterZ + 0.04 * S);
        chassisPivot.add(bench);

        const coaming = makeMesh(`cockpit_coaming_${tag}`, makeRoundedBox(0.065 * S, 0.13 * S, L.cockpitLen * 0.96, 0.016 * S, 2, 2.4), matTrimWood);
        coaming.position.set(sgn * (L.cockpitW * 0.5 + 0.03 * S), L.deckY + 0.08 * S, L.cockpitCenterZ);
        chassisPivot.add(coaming);
    }
    const sternBench = makeMesh('cockpit_stern_bench', makeRoundedBox(L.cockpitW * 0.88, 0.06 * S, 0.26 * S, 0.014 * S, 2, 2.4), matTrimWood);
    sternBench.position.set(0, L.deckY + 0.06 * S, L.cockpitCenterZ - L.cockpitLen * 0.42);
    chassisPivot.add(sternBench);

    const transomPlaque = makeMesh('stern_transom_plaque', makeRoundedBox(L.beam * 0.62, 0.26 * S, 0.05 * S, 0.012 * S, 2, 2.4), matTrimWood);
    transomPlaque.position.set(0, L.deckY - 0.12 * S, L.sternZ - 0.015 * S);
    chassisPivot.add(transomPlaque);
    mountSurfaceDecal('decal_stern_nameplate', transomPlaque, decalTransomMat, [L.beam * 0.54, 0.20 * S], { face: '-z', surfaceOffset: 0.005 });

    const swimStep = makeMesh('stern_swim_step', makeRoundedBox(0.46 * S, 0.05 * S, 0.22 * S, 0.012 * S, 2, 2.4), matDeck);
    swimStep.position.set(0.30 * S, L.hullBottomY + 0.26 * S, L.sternZ - 0.09 * S);
    chassisPivot.add(swimStep);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`swim_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [0.30 * S + sgn * 0.14 * S, L.deckY + 0.02 * S, L.sternZ - 0.04 * S], [0.30 * S + sgn * 0.14 * S, L.hullBottomY + 0.24 * S, L.sternZ - 0.14 * S], 0.016 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    }
    for (let r = 0; r < 2; r++) {
        const ry = L.hullBottomY + (0.44 + r * 0.24) * S;
        makeStrutBetween(`swim_ladder_rung_${r}`, [0.16 * S, ry, L.sternZ - 0.10 * S], [0.44 * S, ry, L.sternZ - 0.10 * S], 0.014 * S, matBrass, { embed: 0.01 * S, parent: chassisPivot });
    }

    const binnacleBase = makeMesh('helm_binnacle_post', makeRoundedBox(0.20 * S, 0.56 * S, 0.18 * S, 0.032 * S, 2, 2.5), matTrimWood);
    binnacleBase.position.set(0, L.deckY + 0.12 * S, L.helmZ + 0.12 * S);
    const binnacleDomeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.06 * S], [0.092 * S, 0.095 * S], [0, 0.098 * S]
    ], 14);
    const binnacleDome = makeMesh('helm_binnacle_compass', binnacleDomeGeo, matBrass);
    binnacleDome.position.set(0, L.deckY + 0.39 * S, L.helmZ + 0.12 * S);
    chassisPivot.add(binnacleBase, binnacleDome);
    binnacleDomeGeo.dispose();
    mountSurfaceDecal('decal_compass_rose', binnacleDome, decalCompassMat, [0.165 * S, 0.165 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.005 });

    const boomYaw = -sailTrim * 0.68;
    const jibYaw = -sailTrim * 0.52;
    const rudderYaw = (sailTrim - 0.18) * 0.42;
    const helmRoll = rudderYaw * 2.2;

    const helmPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [0, L.helmY, L.helmZ], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmOffset = makeOffsetGroup(helmPivot, 'helm_wheel_offset', { rot: [0, 0, helmRoll] });
    const helmRimGeo = new THREE.TorusGeometry(L.rHelm, 0.024 * S, 8, 18);
    helmOffset.add(makeMesh('helm_wheel_rim', helmRimGeo, matTrimWood));
    helmRimGeo.dispose();
    const helmHubGeo = makeLatheProfile([[0, -0.05 * S], [0.058 * S, -0.04 * S], [0.058 * S, 0.04 * S], [0, 0.05 * S]], 12);
    helmHubGeo.rotateX(Math.PI * 0.5);
    helmOffset.add(makeMesh('helm_wheel_hub', helmHubGeo, matBrass));
    helmHubGeo.dispose();
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const dx = Math.cos(ang);
        const dy = Math.sin(ang);
        makeStrutBetween(`helm_spoke_${i}`, [0, 0, 0], [dx * (L.rHelm + 0.065 * S), dy * (L.rHelm + 0.065 * S), 0], [0.015 * S, 0.011 * S], matBrass, { embed: 0.015 * S, parent: helmOffset });
    }
    makeStrutBetween('helm_shaft', [0, L.helmY, L.helmZ - 0.02 * S], [0, L.helmY, L.helmZ + 0.14 * S], 0.026 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.rudderTopY, L.sternZ - 0.03 * S], {
        role: 'boat_rudder', axes: ['y'], limitsDeg: { y: [-40, 40] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, rudderYaw, 0] });
    const rudderPts = [
        [0.02 * S, 0.06 * S],
        [-L.rudderChord * 0.72, 0.04 * S],
        [-L.rudderChord, -L.rudderH * 0.85],
        [-L.rudderChord * 0.22, -L.rudderH],
        [0.04 * S, -L.rudderH * 0.35]
    ];
    const rudderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rudderPts, 0.062 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    rudderOffset.add(makeMesh('rudder_blade', rudderGeo, matTrimWood));
    rudderGeo.dispose();
    for (let p = 0; p < 2; p++) {
        const pintle = makeMesh(`rudder_pintle_${p}`, makeRoundedBox(0.09 * S, 0.04 * S, 0.12 * S, 0.008 * S, 1, 2.4), matBrass);
        pintle.position.set(0, -0.08 * S - p * 0.38 * S, -0.02 * S);
        rudderOffset.add(pintle);
    }
    const tillerPts = [[0, 0.08 * S, -0.02 * S], [0, 0.22 * S, 0.18 * S], [0, 0.24 * S, 0.56 * S]];
    const tillerGeo = makeTaperedTube(tillerPts, [0.028 * S, 0.022 * S, 0.018 * S], 10, 8, { capEnds: true });
    rudderOffset.add(makeMesh('rudder_tiller_arm', tillerGeo, matTrimWood));
    tillerGeo.dispose();

    if (hasCabinHouse) {
        const cabinBody = markNamedPart(makeMesh('cabin_trunk_body', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.cabinH, L.cabinLen, 0.065 * S, 2, 2.3, 0.88)), matCabin));
        cabinBody.position.set(0, L.deckY + L.cabinH * 0.44, L.cabinCenterZ);
        chassisPivot.add(cabinBody);

        const roofCap = makeMesh('cabin_roof_visor', makeRoundedBox(L.cabinW * 0.94, 0.065 * S, L.cabinLen * 1.06, 0.024 * S, 2, 2.4), matTrimWood);
        roofCap.position.set(0, L.deckY + L.cabinH * 0.94, L.cabinCenterZ - 0.02 * S);
        chassisPivot.add(roofCap);

        const wheelhouseCore = makeMesh('cabin_interior_glow', makeRoundedBox(L.cabinW * 0.78, L.cabinH * 0.44, L.cabinLen * 0.76, 0.02 * S, 1, 2.4), matCabinGlow, false);
        wheelhouseCore.position.set(0, L.deckY + L.cabinH * 0.58, L.cabinCenterZ + 0.02 * S);
        chassisPivot.add(wheelhouseCore);

        const frontGlass = makeMesh('cabin_windshield_glass', makeRoundedBox(L.cabinW * 0.72, L.cabinH * 0.38, 0.028 * S, 0.008 * S, 1, 2.4), matGlass, false);
        frontGlass.position.set(0, L.deckY + L.cabinH * 0.60, L.cabinCenterZ + L.cabinLen * 0.47);
        frontGlass.rotation.x = -0.18;
        frontGlass.userData.aoOccluder = false;
        chassisPivot.add(frontGlass);

        const centerMullion = makeMesh('cabin_windshield_mullion', makeRoundedBox(0.04 * S, L.cabinH * 0.42, 0.05 * S, 0.008 * S, 1, 2.4), matTrimWood);
        centerMullion.position.set(0, L.deckY + L.cabinH * 0.60, L.cabinCenterZ + L.cabinLen * 0.475);
        centerMullion.rotation.x = -0.18;
        chassisPivot.add(centerMullion);

        const hatchFrame = makeMesh('companionway_hatch', makeRecessedPanel(L.cabinW * 0.48, L.cabinH * 0.68, 0.09 * S, 0.032 * S, 0.045 * S, 0.008 * S), matTrimWood);
        hatchFrame.rotation.y = Math.PI;
        hatchFrame.position.set(0, L.deckY + L.cabinH * 0.36, L.cabinCenterZ - L.cabinLen * 0.48);
        chassisPivot.add(hatchFrame);

        const portholeRingGeo = new THREE.TorusGeometry(L.rPorthole, 0.018 * S, 8, 16);
        portholeRingGeo.rotateY(Math.PI * 0.5);
        const portholeLensGeo = new THREE.CylinderGeometry(L.rPorthole * 0.88, L.rPorthole * 0.88, 0.022 * S, 14);
        portholeLensGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let k = 0; k < 2; k++) {
                const pz = L.cabinCenterZ + (k === 0 ? 0.24 : -0.22) * S;
                const px = sgn * (L.cabinW * 0.485);
                const py = L.deckY + L.cabinH * 0.48;
                const ring = makeMesh(`porthole_ring_${tag}_${k}`, portholeRingGeo, matBrass);
                ring.position.set(px, py, pz);
                const lens = makeMesh(`porthole_glass_${tag}_${k}`, portholeLensGeo, matGlass, false);
                lens.position.set(px - sgn * 0.004 * S, py, pz);
                lens.userData.aoOccluder = false;
                const backing = makeMesh(`porthole_glow_${tag}_${k}`, portholeLensGeo, matCabinGlow, false);
                backing.position.set(px - sgn * 0.016 * S, py, pz);
                chassisPivot.add(ring, lens, backing);
            }
            const grabRailY = L.deckY + L.cabinH + 0.055 * S;
            makeStrutBetween(`cabin_grabrail_${tag}`, [sgn * (L.cabinW * 0.36), grabRailY, L.cabinCenterZ - L.cabinLen * 0.38], [sgn * (L.cabinW * 0.36), grabRailY, L.cabinCenterZ + L.cabinLen * 0.38], 0.016 * S, matBrass, { parent: chassisPivot });
            for (const gz of [-0.34, 0.0, 0.34]) {
                makeStrutBetween(`cabin_grabpost_${tag}_${gz}`, [sgn * (L.cabinW * 0.36), L.deckY + L.cabinH * 0.92, L.cabinCenterZ + L.cabinLen * gz], [sgn * (L.cabinW * 0.36), grabRailY, L.cabinCenterZ + L.cabinLen * gz], 0.013 * S, matBrass, { embed: 0.015 * S, parent: chassisPivot });
            }
            const navBox = makeMesh(`nav_lantern_box_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.11 * S, 0.014 * S, 1, 2.4), matBrass);
            navBox.position.set(sgn * (L.cabinW * 0.49), L.deckY + L.cabinH * 0.82, L.cabinCenterZ + L.cabinLen * 0.28);
            const navLens = makeMesh(`nav_lantern_lens_${tag}`, makeRoundedBox(0.048 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, 2.4), sgn > 0 ? matPortLight : matStbdLight, false);
            navLens.position.set(sgn * (L.cabinW * 0.515), L.deckY + L.cabinH * 0.82, L.cabinCenterZ + L.cabinLen * 0.305);
            chassisPivot.add(navBox, navLens);
        }
        portholeRingGeo.dispose();
        portholeLensGeo.dispose();

        const doradeBox = makeMesh('cabin_dorade_box', makeRoundedBox(0.18 * S, 0.09 * S, 0.20 * S, 0.018 * S, 2, 2.4), matTrimWood);
        doradeBox.position.set(0.20 * S, L.deckY + L.cabinH + 0.02 * S, L.cabinCenterZ - 0.18 * S);
        const cowlGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.09 * S], [0.072 * S, 0.13 * S], [0, 0.14 * S]], 12);
        const cowlVent = makeMesh('cabin_vent_cowl', cowlGeo, matBrass);
        cowlVent.position.set(0.20 * S, L.deckY + L.cabinH + 0.05 * S, L.cabinCenterZ - 0.18 * S);
        chassisPivot.add(doradeBox, cowlVent);
        cowlGeo.dispose();
    } else {
        const foreHatch = markNamedPart(makeMesh('foredeck_stowage_hatch', makeRoundedBox(0.62 * S, 0.10 * S, 0.58 * S, 0.024 * S, 2, 2.4), matTrimWood));
        foreHatch.position.set(0, L.deckY + 0.065 * S, L.cabinCenterZ + 0.10 * S);
        const hatchLid = makeMesh('foredeck_hatch_lid', makeRoundedBox(0.56 * S, 0.045 * S, 0.52 * S, 0.014 * S, 2, 2.4), matCabin);
        hatchLid.position.set(0, L.deckY + 0.125 * S, L.cabinCenterZ + 0.10 * S);
        const midThwart = makeMesh('midship_thwart_bench', makeRoundedBox(L.beam * 0.78, 0.065 * S, 0.30 * S, 0.016 * S, 2, 2.4), matTrimWood);
        midThwart.position.set(0, L.deckY + 0.05 * S, L.cabinCenterZ - 0.38 * S);
        chassisPivot.add(foreHatch, hatchLid, midThwart);

        const shieldPts = [
            [-0.46 * S, L.deckY + 0.16 * S, L.cabinCenterZ - 0.10 * S],
            [-0.36 * S, L.deckY + 0.24 * S, L.cabinCenterZ + 0.36 * S],
            [0, L.deckY + 0.28 * S, L.cabinCenterZ + 0.50 * S],
            [0.36 * S, L.deckY + 0.24 * S, L.cabinCenterZ + 0.36 * S],
            [0.46 * S, L.deckY + 0.16 * S, L.cabinCenterZ - 0.10 * S]
        ];
        const shieldGeo = makeTaperedTube(shieldPts, 0.048 * S, 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true });
        chassisPivot.add(makeMesh('daysailer_spray_coaming', shieldGeo, matTrimWood));
        shieldGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const navBox = makeMesh(`nav_lantern_box_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.11 * S, 0.014 * S, 1, 2.4), matBrass);
            navBox.position.set(sgn * (L.halfBeam * 0.72), L.deckY + 0.15 * S, L.cabinCenterZ + 0.22 * S);
            const navLens = makeMesh(`nav_lantern_lens_${tag}`, makeRoundedBox(0.048 * S, 0.068 * S, 0.068 * S, 0.010 * S, 1, 2.4), sgn > 0 ? matPortLight : matStbdLight, false);
            navLens.position.set(sgn * (L.halfBeam * 0.75), L.deckY + 0.15 * S, L.cabinCenterZ + 0.245 * S);
            chassisPivot.add(navBox, navLens);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bowSec = evalHullSection(0.76);
        const badgePlaque = makeMesh(`bow_badge_plaque_${tag}`, makeRoundedBox(0.036 * S, 0.20 * S, 0.54 * S, 0.008 * S, 1, 2.4), matTrimWood);
        badgePlaque.position.set(sgn * (bowSec.w * 0.94), bowSec.sheerY - 0.20 * S, bowSec.z);
        badgePlaque.rotation.y = sgn * -0.26;
        chassisPivot.add(badgePlaque);
        mountSurfaceDecal(`decal_bow_badge_${tag}`, badgePlaque, decalBowBadgeMat, [0.46 * S, 0.15 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 });
    }

    const buoyX = -(hasCabinHouse ? L.cabinW * 0.52 + 0.04 * S : L.halfBeam * 0.84);
    const buoyY = hasCabinHouse ? L.deckY + L.cabinH * 0.52 : L.deckY + 0.22 * S;
    const buoyZ = L.cockpitCenterZ + 0.28 * S;
    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.065 * S, 10, 18);
    buoyGeo.rotateY(Math.PI * 0.5);
    const lifebuoy = markNamedPart(makeMesh('starboard_lifebuoy', buoyGeo, matBuoy));
    lifebuoy.position.set(buoyX, buoyY, buoyZ);
    chassisPivot.add(lifebuoy);
    buoyGeo.dispose();
    for (let b = 0; b < 4; b++) {
        const ba = (b / 4) * Math.PI * 2;
        const band = makeMesh(`lifebuoy_band_${b}`, makeRoundedBox(0.145 * S, 0.055 * S, 0.065 * S, 0.01 * S, 1, 2.4), matCabin);
        band.position.set(buoyX, buoyY + Math.cos(ba) * L.rBuoy, buoyZ + Math.sin(ba) * L.rBuoy);
        band.rotation.x = ba;
        chassisPivot.add(band);
    }
    makeStrutBetween('lifebuoy_bracket', [buoyX + 0.12 * S, buoyY, buoyZ], [buoyX - 0.02 * S, buoyY, buoyZ], 0.018 * S, matBrass, { embed: 0.02 * S, parent: chassisPivot });

    const ropeCoilY = L.deckY + 0.06 * S;
    const ropeCoilX = L.halfBeam * 0.44;
    const ropeCoilZ = L.bowZ - 0.88 * S;
    for (let c = 0; c < 3; c++) {
        const coilGeo = new THREE.TorusGeometry((0.16 - c * 0.036) * S, 0.022 * S, 7, 14);
        coilGeo.rotateX(Math.PI * 0.5);
        const coil = makeMesh(`port_mooring_coil_${c}`, coilGeo, matRope);
        coil.position.set(ropeCoilX, ropeCoilY + c * 0.026 * S, ropeCoilZ);
        chassisPivot.add(coil);
        coilGeo.dispose();
    }

    const windlass = makeMesh('bow_anchor_windlass', makeRoundedBox(0.22 * S, 0.14 * S, 0.18 * S, 0.024 * S, 2, 2.4), matBrass);
    windlass.position.set(-0.14 * S, L.deckY + 0.18 * S, L.bowZ - 0.62 * S);
    const anchorShank = makeMesh('bow_anchor_shank', makeRoundedBox(0.038 * S, 0.038 * S, 0.34 * S, 0.008 * S, 1, 2.4), matIron);
    anchorShank.position.set(-0.22 * S, L.deckY + 0.24 * S, L.bowZ - 0.32 * S);
    anchorShank.rotation.y = 0.22;
    const anchorFlukes = makeMesh('bow_anchor_flukes', makeRoundedBox(0.24 * S, 0.036 * S, 0.09 * S, 0.010 * S, 1, 2.4), matIron);
    anchorFlukes.position.set(-0.26 * S, L.deckY + 0.24 * S, L.bowZ - 0.18 * S);
    anchorFlukes.rotation.y = 0.22;
    chassisPivot.add(windlass, anchorShank, anchorFlukes);

    for (const [cx, cz, tag] of [
        [L.halfBeam * 0.66, L.sternZ + 0.24 * S, 'stern_l'],
        [-L.halfBeam * 0.66, L.sternZ + 0.24 * S, 'stern_r'],
        [L.halfBeam * 0.34, L.bowZ - 0.68 * S, 'bow_l']
    ]) {
        const cleat = makeMesh(`mooring_cleat_${tag}`, makeRoundedBox(0.05 * S, 0.055 * S, 0.18 * S, 0.012 * S, 1, 2.4), matBrass);
        cleat.position.set(cx, L.deckY + (tag === 'bow_l' ? 0.19 : 0.09) * S, cz);
        chassisPivot.add(cleat);
    }

    const bowspritStart = [0, L.deckY + L.bowSheerLift - 0.02 * S, L.bowZ - 0.36 * S];
    const bowspritTip = [0, L.deckY + L.bowSheerLift + 0.12 * S, L.bowZ + L.bowspritLen];
    const bowspritGeo = makeTaperedTube([bowspritStart, bowspritTip], [L.rBowsprit, L.rBowsprit * 0.62], 10, 10, { capEnds: true });
    chassisPivot.add(markNamedPart(makeMesh('boat_bowsprit', bowspritGeo, matTrimWood)));
    bowspritGeo.dispose();
    makeStrutBetween('bowsprit_bobstay', [0, L.hullBottomY + 0.52 * S, L.bowZ - 0.16 * S], [0, bowspritTip[1] - 0.02 * S, bowspritTip[2] - 0.08 * S], 0.012 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });

    const mastBaseY = L.deckY - 0.04 * S;
    const mastTopY = mastBaseY + L.mastH;
    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMastBase, 0], [L.rMastBase * 0.94, L.mastH * 0.35],
        [L.rMastBase * 0.72, L.mastH * 0.72], [L.rMastTip, L.mastH], [0, L.mastH + 0.04 * S]
    ], 12);
    const mastMesh = markNamedPart(makeMesh('boat_main_mast', mastGeo, matTrimWood));
    mastMesh.position.set(0, mastBaseY, L.mastZ);
    chassisPivot.add(mastMesh);
    mastGeo.dispose();

    const mastCollarY = hasCabinHouse ? L.deckY + L.cabinH : L.deckY + 0.05 * S;
    const mastCollarGeo = makeLatheProfile([
        [0, 0], [L.rMastBase * 1.65, 0], [L.rMastBase * 1.48, 0.09 * S], [L.rMastBase * 1.15, 0.13 * S], [0, 0.13 * S]
    ], 12);
    const mastCollar = makeMesh('mast_partner_collar', mastCollarGeo, matBrass);
    mastCollar.position.set(0, mastCollarY - 0.02 * S, L.mastZ);
    chassisPivot.add(mastCollar);
    mastCollarGeo.dispose();

    const mastLightHousing = makeMesh('masthead_lantern_housing', makeRoundedBox(0.11 * S, 0.13 * S, 0.11 * S, 0.022 * S, 2, 2.4), matBrass);
    mastLightHousing.position.set(0, mastTopY + 0.06 * S, L.mastZ);
    const mastLightLens = makeMesh('masthead_lantern_lens', makeRoundedBox(0.072 * S, 0.078 * S, 0.072 * S, 0.016 * S, 1, 2.4), matLantern, false);
    mastLightLens.position.set(0, mastTopY + 0.06 * S, L.mastZ);
    chassisPivot.add(mastLightHousing, mastLightLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const chainSec = evalHullSection(0.56);
        const chainPt = [sgn * (chainSec.w - 0.04 * S), chainSec.sheerY + 0.02 * S, L.mastZ - 0.06 * S];
        const spreadTip = [sgn * L.spreaderHalfW, L.spreaderY, L.mastZ];
        makeStrutBetween(`mast_spreader_${tag}`, [0, L.spreaderY, L.mastZ], spreadTip, [0.022 * S, 0.013 * S], matSteel, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`rigging_shroud_lower_${tag}`, chainPt, spreadTip, 0.010 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`rigging_shroud_upper_${tag}`, spreadTip, [0, mastTopY - 0.14 * S, L.mastZ], 0.010 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    }
    makeStrutBetween('rigging_forestay', [0, bowspritTip[1], bowspritTip[2] - 0.06 * S], [0, mastTopY - 0.12 * S, L.mastZ], 0.011 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('rigging_backstay', [0, L.deckY + L.sternSheerLift, L.sternZ + 0.08 * S], [0, mastTopY - 0.08 * S, L.mastZ], 0.010 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomY, L.mastZ - L.rMastBase * 0.8], {
        role: 'sail_boom', axes: ['y'], limitsDeg: { y: [-72, 72] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [0, boomYaw, 0] });
    const gooseneck = makeMesh('boom_gooseneck_bracket', makeRoundedBox(0.11 * S, 0.12 * S, 0.14 * S, 0.016 * S, 1, 2.4), matBrass);
    gooseneck.position.set(0, 0, -0.02 * S);
    const boomGeo = makeTaperedTube([[0, 0, 0], [0, 0.04 * S, -L.boomLen]], [L.rBoom, L.rBoom * 0.72], 12, 10, { capEnds: true });
    boomOffset.add(gooseneck, markNamedPart(makeMesh('boat_main_boom', boomGeo, matTrimWood)));
    boomGeo.dispose();

    const mainSailH = (mastTopY - L.boomY) * 0.92;
    const mainSailGeo = makeSubdividedSheet(L.boomLen * 0.96, mainSailH, 0.018 * S, {
        segX: 12, segY: 14, topWidthRatio: 0.12, bottomWidthRatio: 1.0,
        curveZ: 0.24 * S, wrapCurvX: 0.48, pleatAmp: 0.014 * S, pleatCount: 3, centered: false
    });
    mainSailGeo.rotateY(Math.PI * 0.5);
    const mainSail = markNamedPart(makeMesh('boat_mainsail', mainSailGeo, matSail));
    mainSail.position.set(0, mainSailH + 0.05 * S, -L.boomLen * 0.48);
    mainSail.receiveShadow = false;
    boomOffset.add(mainSail);
    mainSailGeo.dispose();

    const stripeBandH = mainSailH * 0.13;
    const mainStripeGeo = makeSubdividedSheet(L.boomLen * 0.64, stripeBandH, 0.026 * S, {
        segX: 10, segY: 4, topWidthRatio: 0.84, bottomWidthRatio: 1.0,
        curveZ: 0.10 * S, wrapCurvX: 0.48, centered: false
    });
    mainStripeGeo.rotateY(Math.PI * 0.5);
    const mainStripe = makeMesh('mainsail_stripe_band', mainStripeGeo, matSailStripe);
    mainStripe.position.set(0.004 * S, mainSailH * 0.48, -L.boomLen * 0.34);
    mainStripe.receiveShadow = false;
    boomOffset.add(mainStripe);
    mainStripeGeo.dispose();

    makeStrutBetween('boom_vang_strut', [0, -0.34 * S, 0.02 * S], [0, -0.02 * S, -L.boomLen * 0.28], 0.014 * S, matBrass, { embed: 0.015 * S, parent: boomOffset });

    const jibPivot = markNamedPart(mountPivotAtLocal('jib_pivot', chassisPivot, [0, bowspritTip[1] + 0.02 * S, bowspritTip[2] - 0.10 * S], {
        role: 'jib_sail', axes: ['y'], limitsDeg: { y: [-50, 50] }
    }));
    const jibOffset = makeOffsetGroup(jibPivot, 'jib_offset', { rot: [0, jibYaw, 0] });
    const jibFootLen = (bowspritTip[2] - L.mastZ) * 0.88;
    const jibH = (mastTopY - bowspritTip[1]) * 0.82;
    const jibGeo = makeSubdividedSheet(jibFootLen, jibH, 0.016 * S, {
        segX: 10, segY: 12, topWidthRatio: 0.08, bottomWidthRatio: 1.0,
        curveZ: 0.18 * S, wrapCurvX: 0.55, pleatAmp: 0.010 * S, pleatCount: 2, centered: false
    });
    jibGeo.rotateY(Math.PI * 0.5);
    const jibSail = markNamedPart(makeMesh('boat_jib_sail', jibGeo, matSail));
    jibSail.position.set(0, jibH + 0.02 * S, -jibFootLen * 0.52);
    jibSail.receiveShadow = false;
    jibOffset.add(jibSail);
    jibGeo.dispose();

    const pennantPivot = markNamedPart(mountPivotAtLocal('pennant_pivot', chassisPivot, [0, mastTopY + 0.14 * S, L.mastZ], {
        role: 'wind_pennant', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const pennantOffset = makeOffsetGroup(pennantPivot, 'pennant_offset', { rot: [0, boomYaw * 0.85, 0] });
    const pennantGeo = makeSubdividedSheet(0.56 * S, 0.16 * S, 0.012 * S, {
        segX: 6, segY: 3, topWidthRatio: 0.18, bottomWidthRatio: 1.0,
        curveZ: 0.06 * S, centered: true
    });
    pennantGeo.rotateY(Math.PI * 0.5);
    const pennantMesh = makeMesh('masthead_burgee_pennant', pennantGeo, matStripe);
    pennantMesh.position.set(0, 0, -0.28 * S);
    pennantMesh.receiveShadow = false;
    pennantOffset.add(pennantMesh);
    pennantGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.08 * S, L.helmZ - 0.24 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [L.cockpitW * 0.34, L.deckY + 0.10 * S, L.cockpitCenterZ + 0.12 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-L.cockpitW * 0.34, L.deckY + 0.10 * S, L.cockpitCenterZ + 0.12 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.18 * S, L.bowZ - 0.96 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(hullMesh, { name: 'col_hull_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_mast_rig', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.deckY + L.mastH * 0.48, L.mastZ - 0.20 * S],
        halfExtents: [L.spreaderHalfW * 0.85, L.mastH * 0.48, L.boomLen * 0.45]
    });
    addCollider({
        name: 'col_keel_bulb', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, L.hullBottomY * 0.5, 0],
        halfExtents: [0.18 * S, L.hullBottomY * 0.5, 0.68 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            hullLength: Number(L.hullLen.toFixed(4)),
            beamWidth: Number(L.beam.toFixed(4)),
            mastHeight: Number(L.mastH.toFixed(4)),
            helmWheelRadius: Number(L.rHelm.toFixed(4))
        }
    });
}