// Asset: harbor_fishing_boat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft (Maritime Trawler) | Rig: wheeled_vehicle
// Single-root chassis_pivot -> propeller_pivot, rudder_pivot, radar_pivot, wheel_helm_pivot, boom_pivot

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
    placement: {
        surface: 'floor',
        clearanceRadius: 3.1,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'watercraft', 'spinning_propeller', 'fishing_davit'],
    sceneTags: ['boat', 'harbor', 'fishing', 'trawler', 'watercraft', 'maritime', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'harbor_crimson',
            options: ['harbor_crimson', 'nordic_cobalt', 'kelp_emerald']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.3 },
        hasFishingRig: { type: 'boolean', group: 'structure', default: true },
        boomSwing: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harbor Trawler',
            values: { colorway: 'harbor_crimson', accentColor: '', hullLength: 5.4, hasFishingRig: true, boomSwing: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Launch',
            values: { colorway: 'nordic_cobalt', accentColor: '', hullLength: 4.8, hasFishingRig: false, boomSwing: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Trawler Rigged',
            values: { colorway: 'harbor_crimson', accentColor: '', hullLength: 6.0, hasFishingRig: true, boomSwing: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Watch Trawler',
            values: { colorway: 'nordic_cobalt', accentColor: '#FF9E2C', hullLength: 5.7, hasFishingRig: true, boomSwing: 0.25, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Coastal Day Cruiser',
            values: { colorway: 'kelp_emerald', accentColor: '#FF9E2C', hullLength: 5.1, hasFishingRig: false, boomSwing: 0.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_timber_pier', 'harbor_cargo_crane', 'harbor_channel_buoy', 'harbor_fish_market_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_crimson', 'nordic_cobalt', 'kelp_emerald'], 'harbor_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.0, 5.4);
    const hasFishingRig = options.hasFishingRig !== undefined ? Boolean(options.hasFishingRig) : true;
    const boomSwing = clamp(options.boomSwing, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFishingRig, boomSwing, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        harbor_crimson: {
            hull: '#B8363E',
            lower: '#4B2226',
            cabin: '#F5EFE2',
            stripe: '#23354D',
            buoy: '#F26A2E',
            lamp: '#FF9E2C',
            reg: 'MY-402'
        },
        nordic_cobalt: {
            hull: '#2B5B8E',
            lower: '#5C2626',
            cabin: '#F2F5F8',
            stripe: '#E0A83A',
            buoy: '#EE5D36',
            lamp: '#FFAE42',
            reg: 'MY-718'
        },
        kelp_emerald: {
            hull: '#2E6E56',
            lower: '#4E2A22',
            cabin: '#F6F0E4',
            stripe: '#D49A3A',
            buoy: '#F06438',
            lamp: '#FFB347',
            reg: 'MY-285'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_crimson;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const beam = 2.26 * S;
    const halfBeam = beam * 0.5;

    const L = strictLayout({
        S,
        length: len,
        halfL,
        beam,
        halfBeam,
        keelY: 0.14 * S,
        deckY: 0.96 * S,
        bulwarkH: 0.34 * S,
        cabinW: 1.48 * S,
        cabinD: 1.52 * S,
        cabinZ: 0.24 * S,
        cabinBaseY: 0.94 * S,
        cabinSillY: 1.78 * S,
        cabinRoofY: 2.52 * S,
        rProp: 0.24 * S,
        rHelm: 0.20 * S,
        rFender: 0.11 * S,
        rStack: 0.11 * S,
        rMast: 0.042 * S,
        rBuoy: 0.13 * S,
        hasFishingRig
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matHull = makeMat('mat_hull_primary', 'primary_surface', {
        color: pal.hull, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.65, weathering: 'subtle'
    });
    const matHullLower = makeMat('mat_hull_lower', 'secondary_trim', {
        color: pal.lower, roughness: 0.64, metalness: 0.04, weathering: 'subtle'
    });
    const matCabin = makeMat('mat_cabin_cream', 'primary_surface', {
        color: pal.cabin, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.42
    });
    const matStripe = makeMat('mat_trim_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.42, metalness: 0.10
    });
    const matWoodDeck = makeMat('mat_wood_deck', 'wood_natural', {
        color: '#A97848', roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matWoodDark = makeMat('mat_wood_dark', 'wood_natural', {
        color: '#6A4426', roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matSteel = makeMat('mat_steel_marine', 'metal_hardware', {
        color: '#9BA8B6', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_iron_dark', 'metal_hardware', {
        color: '#383F48', roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_brass_marine', 'metal_hardware', {
        color: '#D6A44B', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPropBrass = makeMat('mat_prop_brass', 'metal_hardware', {
        color: '#CFA049', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_rubber_fender', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matRope = makeMat('mat_rope_net', 'cloth_accent', {
        color: '#C9B18A', roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
    });
    const matBuoy = makeMat('mat_buoy_orange', 'cloth_accent', {
        color: pal.buoy, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_cabin_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.46,
        side: THREE.FrontSide, depthWrite: false
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matLamp = makeMat('mat_lamp_warm', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.05,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHullRegDecal = makeCanvasDecal('decal_hull_reg', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(248, 244, 232, 0.96)';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.reg, w * 0.5, h * 0.48, w * 0.88);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.12, h * 0.80, w * 0.76, h * 0.10);
    }, { width: 512, height: 160, roughness: 0.36 });

    const matTransomDecal = makeCanvasDecal('decal_transom_name', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w * 0.22, h, 'maritime_anchor', {
            transparentBg: true, primaryColor: '#F5EFE2', accentColor: '#D6A44B'
        });
        ctx.fillStyle = '#F8F4E8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HARBOR STAR', w * 0.26, h * 0.42, w * 0.68);
        ctx.fillStyle = '#E6C27A';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText(`PORT KLANG · ${pal.reg}`, w * 0.26, h * 0.74, w * 0.68);
    }, { width: 512, height: 160, roughness: 0.40 });

    const matSonarScreen = makeCanvasDecal('decal_sonar_dash', (ctx, w, h) => {
        ctx.fillStyle = '#0D1E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#19D3A2';
        ctx.lineWidth = 4;
        const cx = w * 0.30;
        const cy = h * 0.52;
        for (const rad of [h * 0.36, h * 0.24, h * 0.12]) {
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + h * 0.30, cy - h * 0.18);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.58, h * 0.22, w * 0.32, h * 0.14);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('12.4 KT', w * 0.58, h * 0.56, w * 0.36);
        ctx.fillText('DEP 18M', w * 0.58, h * 0.78, w * 0.36);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18,
        emissive: '#14A88B', emissiveIntensity: nightMode ? 1.1 : 0.35,
        dayEmissive: '#14A88B', dayEmissiveIntensity: 0.35,
        nightEmissive: '#14A88B', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_crimson;
        const lx = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_hull_primary) matByName.mat_hull_primary.color.set(p.hull);
        if (matByName.mat_hull_lower) matByName.mat_hull_lower.color.set(p.lower);
        if (matByName.mat_cabin_cream) matByName.mat_cabin_cream.color.set(p.cabin);
        if (matByName.mat_trim_stripe) matByName.mat_trim_stripe.color.set(p.stripe);
        if (matByName.mat_buoy_orange) matByName.mat_buoy_orange.color.set(p.buoy);
        if (matByName.mat_lamp_warm) {
            matByName.mat_lamp_warm.color.set(lx);
            setDayEmissive(matByName.mat_lamp_warm, lx, 0.28);
            setNightEmissive(matByName.mat_lamp_warm, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    const evalHullHalfBeam = (u) => {
        if (u <= 0.18) return L.halfBeam * (0.82 + 0.16 * (u / 0.18));
        if (u <= 0.58) return L.halfBeam * (0.98 + 0.02 * Math.sin(((u - 0.18) / 0.40) * Math.PI));
        const t = (u - 0.58) / 0.42;
        return Math.max(0.06 * S, L.halfBeam * Math.pow(1 - t, 0.78));
    };
    const evalSheerY = (u) => L.deckY + (u > 0.6 ? Math.pow((u - 0.6) / 0.4, 1.45) * 0.24 * S : 0) + (u < 0.2 ? Math.pow((0.2 - u) / 0.2, 1.4) * 0.05 * S : 0);

    const makeHullCrossSection = (hw, yKeel, yBilge, yChine, yTop, crownH) => [
        [0, yKeel],
        [hw * 0.28, yKeel + (yBilge - yKeel) * 0.36],
        [hw * 0.68, yBilge],
        [hw * 0.94, yChine],
        [hw * 1.00, (yChine + yTop) * 0.52],
        [hw * 0.96, yTop],
        [hw * 0.48, yTop + crownH * 0.72],
        [0, yTop + crownH],
        [-hw * 0.48, yTop + crownH * 0.72],
        [-hw * 0.96, yTop],
        [-hw * 1.00, (yChine + yTop) * 0.52],
        [-hw * 0.94, yChine],
        [-hw * 0.68, yBilge],
        [-hw * 0.28, yKeel + (yBilge - yKeel) * 0.36]
    ];

    const stationUs = [0.0, 0.12, 0.28, 0.48, 0.68, 0.84, 0.94, 1.0];
    const hullPath = stationUs.map((u) => [0, 0, -L.halfL + u * L.length]);
    const hullStations = stationUs.map((u) => {
        const hw = evalHullHalfBeam(u);
        const yTop = evalSheerY(u);
        const yKeel = L.keelY + (u > 0.78 ? Math.pow((u - 0.78) / 0.22, 1.6) * 0.36 * S : 0) + (u < 0.14 ? (0.14 - u) * 0.9 * S : 0);
        const yBilge = yKeel + (yTop - yKeel) * 0.26;
        const yChine = yKeel + (yTop - yKeel) * 0.56;
        return { t: u, profile: makeHullCrossSection(hw, yKeel, yBilge, yChine, yTop, 0.03 * S), scaleX: 1, scaleY: 1 };
    });

    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: lodSeg(22, 12), radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('hull_body', hullGeo, matHull));
    chassisPivot.add(hullMesh);

    const keelPts = [
        [-L.halfL + 0.36 * S, 0.0],
        [L.halfL * 0.78, 0.0],
        [L.halfL * 0.94, 0.26 * S],
        [L.halfL * 0.86, 0.38 * S],
        [-L.halfL + 0.22 * S, 0.34 * S]
    ];
    const keelMesh = makeMesh('hull_keel_skeg', makeBeveledExtrude(keelPts, 0.15 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.03 * S }), matHullLower);
    chassisPivot.add(keelMesh);

    const bootPath = [0.02, 0.22, 0.48, 0.74, 0.90].map((u) => [0, 0, -L.halfL + u * L.length]);
    const bootStations = [0.02, 0.22, 0.48, 0.74, 0.90].map((u) => {
        const hw = evalHullHalfBeam(u) * 0.99;
        const yBot = L.keelY + 0.04 * S + (u > 0.76 ? (u - 0.76) * 0.8 * S : 0);
        const yTop = L.deckY * 0.46;
        return { t: (u - 0.02) / 0.88, profile: makeHullCrossSection(hw, yBot, yBot + 0.08 * S, yTop - 0.06 * S, yTop, 0.01 * S), scaleX: 1, scaleY: 1 };
    });
    const bootMesh = makeMesh('hull_antifouling_band', makeLoftSurface(bootPath, bootStations, {
        tubularSeg: lodSeg(14, 8), radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }), matHullLower);
    chassisPivot.add(bootMesh);

    const deckInsetPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const z = -L.halfL + 0.08 * S + u * (L.length - 0.24 * S);
        const hw = Math.max(0.05 * S, evalHullHalfBeam(u) * 0.88);
        deckInsetPts.push([hw, z]);
    }
    for (let i = 10; i >= 0; i--) {
        const u = i / 10;
        const z = -L.halfL + 0.08 * S + u * (L.length - 0.24 * S);
        const hw = Math.max(0.05 * S, evalHullHalfBeam(u) * 0.88);
        deckInsetPts.push([-hw, z]);
    }
    const deckSlab = makeMesh('deck_plank_surface', makeBeveledExtrude(deckInsetPts, 0.055 * S, 0.01 * S, { axis: 'y' }), matWoodDeck);
    deckSlab.position.set(0, L.deckY + 0.022 * S, 0);
    chassisPivot.add(deckSlab);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bulwarkPts = [];
        const capPts = [];
        const rubPts = [];
        for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const z = -L.halfL + 0.04 * S + u * (L.length - 0.08 * S);
            const hw = evalHullHalfBeam(u);
            const sy = evalSheerY(u);
            bulwarkPts.push([sgn * (hw * 0.91), sy + L.bulwarkH * 0.44, z]);
            capPts.push([sgn * (hw * 0.92), sy + L.bulwarkH * 0.92, z]);
            rubPts.push([sgn * (hw * 0.99 + 0.015 * S), sy - 0.04 * S, z]);
        }
        const bwMesh = makeMesh(`bulwark_${tag}`, makeTaperedTube(bulwarkPts, L.bulwarkH * 0.52, lodSeg(18, 10), 8, {
            profile: 'rect', aspect: 0.28, normalHint: [1, 0, 0]
        }), matCabin);
        const capMesh = makeMesh(`caprail_${tag}`, makeTaperedTube(capPts, 0.055 * S, lodSeg(18, 10), 8, {
            profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0]
        }), matWoodDark);
        const rubMesh = makeMesh(`rubrail_${tag}`, makeTaperedTube(rubPts, 0.044 * S, lodSeg(18, 10), 8, {
            profile: 'd_trim', aspect: 0.72, normalHint: [sgn, 0, 0]
        }), matWoodDark);
        chassisPivot.add(bwMesh, capMesh, rubMesh);
    }

    const sternHw = evalHullHalfBeam(0.0) * 0.91;
    const sternSy = evalSheerY(0.0);
    const sternBulwark = makeMesh('bulwark_stern', bakeConvexEdgeHighlight(makeRoundedBox(sternHw * 2.02, L.bulwarkH, 0.11 * S, 0.018 * S, 2, smooth)), matCabin);
    sternBulwark.position.set(0, sternSy + L.bulwarkH * 0.44, -L.halfL + 0.08 * S);
    const sternCap = makeMesh('caprail_stern', bakeConvexEdgeHighlight(makeRoundedBox(sternHw * 2.08, 0.068 * S, 0.14 * S, 0.018 * S, 2, smooth)), matWoodDark);
    sternCap.position.set(0, sternSy + L.bulwarkH * 0.94, -L.halfL + 0.08 * S);
    chassisPivot.add(sternBulwark, sternCap);

    const fenderGeo = new THREE.TorusGeometry(L.rFender, 0.042 * S, 6, lodSeg(12, 8));
    fenderGeo.rotateY(Math.PI * 0.5);
    const fenderUs = [0.22, 0.46, 0.70];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, u] of fenderUs.entries()) {
            const z = -L.halfL + u * L.length;
            const hw = evalHullHalfBeam(u);
            const sy = evalSheerY(u);
            const fx = sgn * (hw + 0.025 * S);
            const fy = sy - 0.24 * S;
            const fender = makeMesh(`fender_${tag}_${idx}`, fenderGeo, matRubber);
            fender.position.set(fx, fy, z);
            chassisPivot.add(fender);
            makeStrutBetween(`fender_rope_${tag}_${idx}`, [sgn * (hw * 0.92), sy + L.bulwarkH * 0.88, z], [fx, fy + L.rFender * 0.8, z], 0.012 * S, matRope, { parent: chassisPivot });
        }
    }
    fenderGeo.dispose();

    const bowZ = L.halfL - 0.62 * S;
    const bowY = evalSheerY(0.86);
    const bittsBase = makeMesh('bow_bitts_base', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.08 * S, 0.24 * S, 0.016 * S, 2, smooth)), matWoodDark);
    bittsBase.position.set(0, bowY + 0.02 * S, bowZ);
    chassisPivot.add(bittsBase);
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.052 * S, 0.04 * S], [0.042 * S, 0.16 * S], [0.062 * S, 0.18 * S], [0.062 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(10, 6));
    for (const sgn of [-1, 1]) {
        const bol = makeMesh(`bow_bollard_${sgn > 0 ? 'l' : 'r'}`, bollardGeo, matDarkIron);
        bol.position.set(sgn * 0.11 * S, bowY + 0.04 * S, bowZ);
        chassisPivot.add(bol);
    }
    bollardGeo.dispose();

    const anchorX = -evalHullHalfBeam(0.88) - 0.02 * S;
    const anchorZ = L.halfL - 0.56 * S;
    const anchorY = bowY - 0.14 * S;
    const anchorShank = makeMesh('bow_anchor_shank', makeRoundedBox(0.045 * S, 0.34 * S, 0.05 * S, 0.01 * S, 1, 2.4), matDarkIron);
    anchorShank.position.set(anchorX, anchorY, anchorZ);
    anchorShank.rotation.set(0.28, 0, -0.18);
    const anchorFluke = makeMesh('bow_anchor_fluke', makeRoundedBox(0.055 * S, 0.10 * S, 0.26 * S, 0.015 * S, 1, 2.4), matDarkIron);
    anchorFluke.position.set(anchorX - 0.02 * S, anchorY - 0.14 * S, anchorZ - 0.04 * S);
    anchorFluke.rotation.set(0.28, 0, -0.18);
    chassisPivot.add(anchorShank, anchorFluke);

    const holdZ = L.cabinZ + L.cabinD * 0.5 + 0.62 * S;
    const holdCoaming = makeMesh('fish_hold_coaming', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.18 * S, 0.72 * S, 0.02 * S, 2, smooth)), matWoodDark);
    holdCoaming.position.set(0, L.deckY + 0.10 * S, holdZ);
    const holdLid = makeMesh('fish_hold_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.90 * S, 0.065 * S, 0.76 * S, 0.018 * S, 2, smooth)), matWoodDeck);
    holdLid.position.set(0, L.deckY + 0.20 * S, holdZ);
    chassisPivot.add(holdCoaming, holdLid);
    for (const sgn of [-1, 1]) {
        const clasp = makeMesh(`fish_hold_clasp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.09 * S, 0.04 * S, 0.008 * S, 1, 2.4), matBrass);
        clasp.position.set(sgn * 0.24 * S, L.deckY + 0.17 * S, holdZ + 0.37 * S);
        chassisPivot.add(clasp);
    }

    const cabW = L.cabinW;
    const cabD = L.cabinD;
    const cabHalfW = cabW * 0.5;
    const cabHalfD = cabD * 0.5;
    const lowWallH = L.cabinSillY - L.cabinBaseY;
    const winH = L.cabinRoofY - L.cabinSillY;

    const cabCoaming = makeMesh('cabin_coaming', bakeConvexEdgeHighlight(makeRoundedBox(cabW + 0.08 * S, 0.14 * S, cabD + 0.08 * S, 0.02 * S, 2, smooth)), matStripe);
    cabCoaming.position.set(0, L.cabinBaseY + 0.06 * S, L.cabinZ);
    const cabWallFront = makeMesh('cabin_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(cabW, lowWallH, 0.10 * S, 0.018 * S, 2, smooth)), matCabin);
    cabWallFront.position.set(0, L.cabinBaseY + lowWallH * 0.5, L.cabinZ + cabHalfD - 0.05 * S);
    const cabWallL = makeMesh('cabin_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, lowWallH, cabD - 0.16 * S, 0.016 * S, 2, smooth)), matCabin);
    cabWallL.position.set(cabHalfW - 0.05 * S, L.cabinBaseY + lowWallH * 0.5, L.cabinZ);
    const cabWallR = makeMesh('cabin_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, lowWallH, cabD - 0.16 * S, 0.016 * S, 2, smooth)), matCabin);
    cabWallR.position.set(-cabHalfW + 0.05 * S, L.cabinBaseY + lowWallH * 0.5, L.cabinZ);

    const cabWallRear = makeMesh('cabin_wall_rear', makeRecessedPanel(cabW, L.cabinRoofY - L.cabinBaseY, 0.12 * S, 0.34 * S, 0.07 * S, 0.014 * S, { face: '-z' }), matCabin);
    cabWallRear.position.set(0, (L.cabinBaseY + L.cabinRoofY) * 0.5, L.cabinZ - cabHalfD + 0.06 * S);
    const cabDoor = makeMesh('cabin_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 1.32 * S, 0.05 * S, 0.012 * S, 2, smooth)), matWoodDark);
    cabDoor.position.set(0, L.cabinBaseY + 0.70 * S, L.cabinZ - cabHalfD + 0.07 * S);
    const cabDoorHandle = makeMesh('cabin_door_handle', makeRoundedBox(0.03 * S, 0.14 * S, 0.05 * S, 0.008 * S, 1, 2.4), matBrass);
    cabDoorHandle.position.set(0.22 * S, L.cabinBaseY + 0.72 * S, L.cabinZ - cabHalfD + 0.02 * S);
    chassisPivot.add(cabCoaming, cabWallFront, cabWallL, cabWallR, cabWallRear, cabDoor, cabDoorHandle);

    const portholeGeo = new THREE.TorusGeometry(0.12 * S, 0.024 * S, 6, lodSeg(14, 8));
    portholeGeo.rotateY(Math.PI * 0.5);
    const portholeGlassGeo = new THREE.CylinderGeometry(0.105 * S, 0.105 * S, 0.02 * S, lodSeg(12, 8));
    portholeGlassGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pRing = makeMesh(`cabin_porthole_ring_${tag}`, portholeGeo, matBrass);
        pRing.position.set(sgn * (cabHalfW + 0.01 * S), L.cabinBaseY + lowWallH * 0.56, L.cabinZ + 0.24 * S);
        const pGlass = makeMesh(`cabin_porthole_glass_${tag}`, portholeGlassGeo, matGlass, false);
        pGlass.position.set(sgn * (cabHalfW + 0.005 * S), L.cabinBaseY + lowWallH * 0.56, L.cabinZ + 0.24 * S);
        pGlass.userData.aoOccluder = false;
        chassisPivot.add(pRing, pGlass);
    }
    portholeGeo.dispose();
    portholeGlassGeo.dispose();

    const frontRakeZ = 0.12 * S;
    const pillarCorners = [
        ['fl', [cabHalfW - 0.05 * S, L.cabinSillY, L.cabinZ + cabHalfD - 0.05 * S], [cabHalfW - 0.05 * S, L.cabinRoofY, L.cabinZ + cabHalfD - 0.05 * S + frontRakeZ]],
        ['fr', [-cabHalfW + 0.05 * S, L.cabinSillY, L.cabinZ + cabHalfD - 0.05 * S], [-cabHalfW + 0.05 * S, L.cabinRoofY, L.cabinZ + cabHalfD - 0.05 * S + frontRakeZ]],
        ['rl', [cabHalfW - 0.05 * S, L.cabinSillY, L.cabinZ - cabHalfD + 0.06 * S], [cabHalfW - 0.05 * S, L.cabinRoofY, L.cabinZ - cabHalfD + 0.06 * S]],
        ['rr', [-cabHalfW + 0.05 * S, L.cabinSillY, L.cabinZ - cabHalfD + 0.06 * S], [-cabHalfW + 0.05 * S, L.cabinRoofY, L.cabinZ - cabHalfD + 0.06 * S]],
        ['ml', [cabHalfW * 0.34, L.cabinSillY, L.cabinZ + cabHalfD - 0.05 * S], [cabHalfW * 0.34, L.cabinRoofY, L.cabinZ + cabHalfD - 0.05 * S + frontRakeZ]],
        ['mr', [-cabHalfW * 0.34, L.cabinSillY, L.cabinZ + cabHalfD - 0.05 * S], [-cabHalfW * 0.34, L.cabinRoofY, L.cabinZ + cabHalfD - 0.05 * S + frontRakeZ]]
    ];
    for (const [pTag, pA, pB] of pillarCorners) {
        makeStrutBetween(`cabin_pillar_${pTag}`, pA, pB, 0.036 * S, matCabin, { embed: 0.025 * S, parent: chassisPivot });
    }

    const winTilt = Math.atan2(frontRakeZ, winH);
    const winFront = makeMesh('cabin_glass_front', makeRoundedBox(cabW - 0.12 * S, winH * 0.96, 0.025 * S, 0.006 * S, 1, 2.4), matGlass, false);
    winFront.position.set(0, L.cabinSillY + winH * 0.5, L.cabinZ + cabHalfD - 0.05 * S + frontRakeZ * 0.5);
    winFront.rotation.x = winTilt;
    winFront.userData.aoOccluder = false;
    chassisPivot.add(winFront);

    for (const sgn of [-1, 1]) {
        const winSide = makeMesh(`cabin_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.025 * S, winH * 0.92, cabD - 0.14 * S, 0.006 * S, 1, 2.4), matGlass, false);
        winSide.position.set(sgn * (cabHalfW - 0.05 * S), L.cabinSillY + winH * 0.5, L.cabinZ + frontRakeZ * 0.25);
        winSide.userData.aoOccluder = false;
        chassisPivot.add(winSide);
    }

    const helmConsole = makeMesh('helm_console', bakeConvexEdgeHighlight(makeRoundedBox(cabW - 0.24 * S, 0.62 * S, 0.40 * S, 0.024 * S, 2, smooth)), matWoodDark);
    helmConsole.position.set(0, L.cabinBaseY + 0.38 * S, L.cabinZ + cabHalfD - 0.30 * S);
    chassisPivot.add(helmConsole);

    const sonarBox = makeMesh('helm_sonar_unit', makeRoundedBox(0.36 * S, 0.22 * S, 0.10 * S, 0.015 * S, 1, 2.4), matDarkIron);
    sonarBox.position.set(0.24 * S, L.cabinBaseY + 0.78 * S, L.cabinZ + cabHalfD - 0.24 * S);
    sonarBox.rotation.x = -0.35;
    chassisPivot.add(sonarBox);
    mountSurfaceDecal('helm_dash_decal', sonarBox, matSonarScreen, [0.31 * S, 0.17 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    const helmPivot = markNamedPart(mountPivotAtLocal('wheel_helm_pivot', chassisPivot, [-0.18 * S, L.cabinBaseY + 0.76 * S, L.cabinZ + cabHalfD - 0.52 * S], {
        role: 'steering_wheel', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmRimGeo = new THREE.TorusGeometry(L.rHelm, 0.020 * S, 6, lodSeg(16, 10));
    helmPivot.add(makeMesh('helm_wheel_rim', helmRimGeo, matWoodDark));
    helmRimGeo.dispose();
    const helmHubGeo = new THREE.CylinderGeometry(0.042 * S, 0.048 * S, 0.08 * S, 8);
    helmHubGeo.rotateX(Math.PI * 0.5);
    helmPivot.add(makeMesh('helm_wheel_hub', helmHubGeo, matBrass));
    helmHubGeo.dispose();
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${i}`, [0, 0, 0], [Math.cos(ang) * (L.rHelm + 0.045 * S), Math.sin(ang) * (L.rHelm + 0.045 * S), 0], 0.011 * S, matBrass, { parent: helmPivot });
    }

    const seatBase = makeMesh('helm_seat_pedestal', makeRoundedBox(0.16 * S, 0.42 * S, 0.16 * S, 0.02 * S, 1, 2.4), matDarkIron);
    seatBase.position.set(-0.18 * S, L.cabinBaseY + 0.22 * S, L.cabinZ - 0.12 * S);
    const seatCushion = makeMesh('helm_seat_cushion', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.11 * S, 0.44 * S, 0.03 * S, 2, smooth)), matStripe);
    seatCushion.position.set(-0.18 * S, L.cabinBaseY + 0.46 * S, L.cabinZ - 0.12 * S);
    const seatBack = makeMesh('helm_seat_back', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.44 * S, 0.10 * S, 0.028 * S, 2, smooth)), matStripe);
    seatBack.position.set(-0.18 * S, L.cabinBaseY + 0.70 * S, L.cabinZ - 0.30 * S);
    const cabinLamp = makeMesh('cabin_overhead_lamp', makeRoundedBox(0.22 * S, 0.055 * S, 0.14 * S, 0.016 * S, 1, 2.4), matLamp, false);
    cabinLamp.position.set(0, L.cabinRoofY - 0.04 * S, L.cabinZ + 0.08 * S);
    chassisPivot.add(seatBase, seatCushion, seatBack, cabinLamp);

    const roofW = cabW + 0.22 * S;
    const roofD = cabD + 0.36 * S;
    const cabinRoof = markNamedPart(makeMesh('cabin_roof', bakeConvexEdgeHighlight(makeRoundedBox(roofW, 0.12 * S, roofD, 0.032 * S, 2, smooth)), matCabin));
    cabinRoof.position.set(0, L.cabinRoofY + 0.05 * S, L.cabinZ + 0.08 * S);
    const roofTrim = makeMesh('cabin_roof_trim', bakeConvexEdgeHighlight(makeRoundedBox(roofW + 0.03 * S, 0.045 * S, roofD + 0.03 * S, 0.016 * S, 2, smooth)), matStripe);
    roofTrim.position.set(0, L.cabinRoofY + 0.01 * S, L.cabinZ + 0.08 * S);
    chassisPivot.add(cabinRoof, roofTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (roofW * 0.44);
        makeStrutBetween(`roof_rail_top_${tag}`, [rx, L.cabinRoofY + 0.22 * S, L.cabinZ - cabHalfD + 0.04 * S], [rx, L.cabinRoofY + 0.22 * S, L.cabinZ + cabHalfD + 0.14 * S], 0.018 * S, matBrass, { parent: chassisPivot });
        for (const [pi, pz] of [L.cabinZ - cabHalfD + 0.08 * S, L.cabinZ + 0.06 * S, L.cabinZ + cabHalfD + 0.10 * S].entries()) {
            makeStrutBetween(`roof_rail_post_${tag}_${pi}`, [rx, L.cabinRoofY + 0.08 * S, pz], [rx, L.cabinRoofY + 0.22 * S, pz], 0.015 * S, matBrass, { parent: chassisPivot });
        }
        const navBox = makeMesh(`nav_light_box_${tag}`, makeRoundedBox(0.11 * S, 0.12 * S, 0.16 * S, 0.014 * S, 1, 2.4), matDarkIron);
        navBox.position.set(sgn * (roofW * 0.50), L.cabinRoofY + 0.15 * S, L.cabinZ + cabHalfD + 0.02 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.06 * S, 0.07 * S, 0.06 * S, 0.012 * S, 1, 2.4), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (roofW * 0.50), L.cabinRoofY + 0.15 * S, L.cabinZ + cabHalfD + 0.09 * S);
        chassisPivot.add(navBox, navLens);
    }

    const stackX = -cabHalfW * 0.54;
    const stackZ = L.cabinZ - cabHalfD + 0.24 * S;
    const stackY = L.cabinRoofY + 0.08 * S;
    const stackGeo = makeLatheProfile([
        [0, 0], [L.rStack * 1.18, 0], [L.rStack * 1.12, 0.10 * S], [L.rStack, 0.14 * S],
        [L.rStack * 0.96, 0.72 * S], [L.rStack * 1.10, 0.76 * S], [L.rStack * 1.10, 0.84 * S], [0, 0.84 * S]
    ], lodSeg(14, 8));
    const smokestack = markNamedPart(makeMesh('smokestack_body', stackGeo, matDarkIron));
    smokestack.position.set(stackX, stackY, stackZ);
    const stackBandGeo = makeLatheProfile([
        [0, 0], [L.rStack * 1.07, 0], [L.rStack * 1.07, 0.18 * S], [0, 0.18 * S]
    ], lodSeg(14, 8));
    const stackBand = makeMesh('smokestack_stripe', stackBandGeo, matHull);
    stackBand.position.set(stackX, stackY + 0.42 * S, stackZ);
    chassisPivot.add(smokestack, stackBand);
    stackGeo.dispose();
    stackBandGeo.dispose();

    const lifeRingGeo = new THREE.TorusGeometry(0.18 * S, 0.052 * S, 8, lodSeg(16, 10));
    lifeRingGeo.rotateY(Math.PI * 0.5);
    const lifeRing = markNamedPart(makeMesh('lifebuoy_ring', lifeRingGeo, matBuoy));
    lifeRing.position.set(cabHalfW + 0.055 * S, L.cabinBaseY + lowWallH * 0.54, L.cabinZ - 0.34 * S);
    chassisPivot.add(lifeRing);
    lifeRingGeo.dispose();

    const hornGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.025 * S, 0.14 * S], [0.068 * S, 0.24 * S], [0, 0.24 * S]
    ], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    const airHorn = makeMesh('roof_air_horn', hornGeo, matBrass);
    airHorn.position.set(0.28 * S, L.cabinRoofY + 0.17 * S, L.cabinZ + cabHalfD + 0.02 * S);
    chassisPivot.add(airHorn);
    hornGeo.dispose();

    const mastZ = L.cabinZ + 0.16 * S;
    const mastTopY = L.cabinRoofY + 1.06 * S;
    makeStrutBetween('roof_mast_pole', [0, L.cabinRoofY + 0.06 * S, mastZ], [0, mastTopY, mastZ], L.rMast, matSteel, { parent: chassisPivot });
    makeStrutBetween('roof_mast_brace_l', [0.24 * S, L.cabinRoofY + 0.06 * S, mastZ - 0.16 * S], [0, L.cabinRoofY + 0.56 * S, mastZ], 0.02 * S, matSteel, { parent: chassisPivot });
    makeStrutBetween('roof_mast_brace_r', [-0.24 * S, L.cabinRoofY + 0.06 * S, mastZ - 0.16 * S], [0, L.cabinRoofY + 0.56 * S, mastZ], 0.02 * S, matSteel, { parent: chassisPivot });
    const mastLamp = makeMesh('masthead_beacon', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.03 * S, 1, 2.4), matLamp, false);
    mastLamp.position.set(0, mastTopY + 0.05 * S, mastZ);
    chassisPivot.add(mastLamp);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.cabinRoofY + 0.68 * S, mastZ + 0.02 * S], {
        role: 'radar_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.024 * S, 1, 2.4), matCabin);
    radarPedestal.position.set(0, 0.02 * S, 0);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.075 * S, 0.11 * S, 0.024 * S, 2, smooth)), matCabin);
    radarBar.position.set(0, 0.10 * S, 0);
    const radarStripe = makeMesh('radar_stripe', makeRoundedBox(0.69 * S, 0.026 * S, 0.05 * S, 0.008 * S, 1, 2.4), matStripe);
    radarStripe.position.set(0, 0.10 * S, 0.035 * S);
    radarPivot.add(radarPedestal, radarBar, radarStripe);

    const propZ = -L.halfL + 0.28 * S;
    const propY = L.keelY + 0.12 * S;
    makeStrutBetween('propeller_shaft', [0, propY + 0.04 * S, propZ + 0.52 * S], [0, propY, propZ - 0.02 * S], 0.032 * S, matSteel, { parent: chassisPivot });
    const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', chassisPivot, [0, propY, propZ], {
        role: 'propeller_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 120, spinAxis: 'z' }
    }));
    const propHubGeo = makeLatheProfile([[0, -0.07 * S], [0.055 * S, -0.04 * S], [0.062 * S, 0.04 * S], [0.04 * S, 0.08 * S], [0, 0.08 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('propeller_hub', propHubGeo, matPropBrass));
    propHubGeo.dispose();
    const bladePts = [[0, 0], [0.045 * S, 0.05 * S], [0.082 * S, 0.16 * S], [0.045 * S, L.rProp], [-0.025 * S, L.rProp * 0.94], [-0.042 * S, 0.10 * S]];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S });
    for (let i = 0; i < 3; i++) {
        const bWrap = new THREE.Group();
        bWrap.name = `prop_blade_wrap_${i}`;
        bWrap.rotation.z = (i / 3) * Math.PI * 2;
        const blade = makeMesh(`propeller_blade_${i}`, bladeGeo, matPropBrass);
        blade.rotation.y = 0.42;
        bWrap.add(blade);
        propPivot.add(bWrap);
    }
    bladeGeo.dispose();

    const rudderZ = -L.halfL + 0.04 * S;
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.keelY + 0.24 * S, rudderZ], {
        role: 'rudder_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    makeStrutBetween('rudder_stock', [0, -0.14 * S, 0], [0, 0.46 * S, 0], 0.028 * S, matSteel, { parent: rudderPivot });
    const rudderPts = [[0.03 * S, -0.18 * S], [-0.24 * S, -0.16 * S], [-0.26 * S, 0.18 * S], [0.03 * S, 0.22 * S]];
    const rudderBlade = makeMesh('rudder_blade', makeBeveledExtrude(rudderPts, 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.015 * S }), matHullLower);
    rudderPivot.add(rudderBlade);

    let boomHost = null;
    if (hasFishingRig) {
        const gantryZ = -L.halfL + 0.34 * S;
        const gHalfW = evalHullHalfBeam(0.08) * 0.88;
        const gTopY = L.deckY + 1.82 * S;
        makeStrutBetween('gantry_leg_l', [gHalfW, L.deckY + 0.28 * S, gantryZ + 0.14 * S], [gHalfW * 0.72, gTopY, gantryZ - 0.18 * S], 0.052 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween('gantry_leg_r', [-gHalfW, L.deckY + 0.28 * S, gantryZ + 0.14 * S], [-gHalfW * 0.72, gTopY, gantryZ - 0.18 * S], 0.052 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween('gantry_crossbar', [gHalfW * 0.76, gTopY, gantryZ - 0.18 * S], [-gHalfW * 0.76, gTopY, gantryZ - 0.18 * S], 0.056 * S, matSteel, { parent: chassisPivot });
        const pulley = makeMesh('gantry_pulley_block', makeRoundedBox(0.14 * S, 0.22 * S, 0.12 * S, 0.02 * S, 1, 2.4), matDarkIron);
        pulley.position.set(0, gTopY - 0.14 * S, gantryZ - 0.18 * S);
        const floodLamp = makeMesh('gantry_work_lamp', makeRoundedBox(0.18 * S, 0.10 * S, 0.09 * S, 0.015 * S, 1, 2.4), matLamp, false);
        floodLamp.position.set(0, gTopY + 0.08 * S, gantryZ - 0.12 * S);
        chassisPivot.add(pulley, floodLamp);

        const boomBaseX = -L.halfBeam * 0.62;
        const boomBaseZ = -L.halfL * 0.42;
        const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [boomBaseX, L.deckY + 0.04 * S, boomBaseZ], {
            role: 'crane_boom', axes: ['y'], limitsDeg: { y: [-65, 35] }
        }));
        boomHost = makeOffsetGroup(boomPivot, 'boom_swing_offset', { rot: [0, -boomSwing * 0.85, 0] });

        const davitPed = makeMesh('davit_pedestal', makeRoundedBox(0.24 * S, 0.34 * S, 0.24 * S, 0.025 * S, 2, smooth), matDarkIron);
        davitPed.position.set(0, 0.17 * S, 0);
        boomHost.add(davitPed);
        makeStrutBetween('davit_boom_arm', [0, 0.28 * S, 0], [-0.42 * S, 1.38 * S, -0.78 * S], [0.056 * S, 0.040 * S], matSteel, { parent: boomHost });
        makeStrutBetween('davit_brace', [0, 0.18 * S, -0.06 * S], [-0.22 * S, 0.86 * S, -0.42 * S], 0.028 * S, matSteel, { parent: boomHost });

        const winchGeo = makeLatheProfile([[0, -0.14 * S], [0.13 * S, -0.14 * S], [0.13 * S, -0.10 * S], [0.095 * S, -0.09 * S], [0.095 * S, 0.09 * S], [0.13 * S, 0.10 * S], [0.13 * S, 0.14 * S], [0, 0.14 * S]], 12);
        winchGeo.rotateZ(Math.PI * 0.5);
        const winchDrum = makeMesh('davit_winch_drum', winchGeo, matRope);
        winchDrum.position.set(0.08 * S, 0.42 * S, -0.06 * S);
        boomHost.add(winchDrum);
        winchGeo.dispose();

        makeStrutBetween('davit_hoist_cable', [-0.42 * S, 1.36 * S, -0.78 * S], [-0.42 * S, 0.78 * S, -0.78 * S], 0.012 * S, matDarkIron, { parent: boomHost });
        const hookBlock = makeMesh('davit_hook_block', makeRoundedBox(0.11 * S, 0.16 * S, 0.08 * S, 0.018 * S, 1, 2.4), matBrass);
        hookBlock.position.set(-0.42 * S, 0.72 * S, -0.78 * S);
        boomHost.add(hookBlock);

        const buoyGeo = makeLatheProfile([[0, -L.rBuoy], [L.rBuoy * 0.75, -L.rBuoy * 0.65], [L.rBuoy, 0], [L.rBuoy * 0.75, L.rBuoy * 0.65], [0, L.rBuoy]], 12);
        for (const [bi, bp] of [[-0.50 * S, 0.56 * S, -0.76 * S], [-0.34 * S, 0.54 * S, -0.82 * S]].entries()) {
            const buoy = makeMesh(`trawl_buoy_${bi}`, buoyGeo, matBuoy);
            buoy.position.set(bp[0], bp[1], bp[2]);
            boomHost.add(buoy);
        }
        buoyGeo.dispose();

        const crateZ = -L.halfL * 0.44;
        const crateX = L.halfBeam * 0.42;
        for (let ci = 0; ci < 2; ci++) {
            const crate = makeMesh(`fish_crate_${ci}`, makeRecessedPanel(0.56 * S, 0.28 * S, 0.40 * S, 0.045 * S, 0.14 * S, 0.012 * S, { face: '+y' }), matWoodDeck);
            crate.position.set(crateX, L.deckY + 0.18 * S + ci * 0.285 * S, crateZ + (ci === 1 ? 0.04 * S : 0));
            crate.rotation.y = ci === 1 ? 0.14 : -0.06;
            chassisPivot.add(crate);
        }

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.20 * S, 0.22 * S], [0.20 * S, 0.36 * S], [0.16 * S, 0.56 * S], [0, 0.56 * S]
        ], lodSeg(14, 8));
        const baitBarrel = makeMesh('aft_bait_barrel', barrelGeo, matWoodDark);
        baitBarrel.position.set(L.halfBeam * 0.46, L.deckY + 0.04 * S, -L.halfL * 0.70);
        chassisPivot.add(baitBarrel);
        barrelGeo.dispose();
    } else {
        const benchZ = -L.halfL + 0.44 * S;
        const benchRear = makeMesh('aft_bench_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.68, 0.32 * S, 0.44 * S, 0.025 * S, 2, smooth)), matWoodDark);
        benchRear.position.set(0, L.deckY + 0.19 * S, benchZ);
        const cushionRear = makeMesh('aft_cushion_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.beam * 0.64, 0.10 * S, 0.40 * S, 0.03 * S, 2, smooth)), matCabin);
        cushionRear.position.set(0, L.deckY + 0.39 * S, benchZ);
        chassisPivot.add(benchRear, cushionRear);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sideBench = makeMesh(`aft_bench_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.32 * S, 0.96 * S, 0.024 * S, 2, smooth)), matWoodDark);
            sideBench.position.set(sgn * (L.halfBeam * 0.58), L.deckY + 0.19 * S, benchZ + 0.66 * S);
            const sideCush = makeMesh(`aft_cushion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.10 * S, 0.90 * S, 0.028 * S, 2, smooth)), matCabin);
            sideCush.position.set(sgn * (L.halfBeam * 0.58), L.deckY + 0.39 * S, benchZ + 0.66 * S);
            chassisPivot.add(sideBench, sideCush);
        }
    }

    mountSurfaceDecal('decal_hull_l', hullMesh, matHullRegDecal, [0.84 * S, 0.26 * S], {
        face: '+x', offsetUV: [0.92 * S, 0.20 * S], surfaceOffset: 0.006, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_hull_r', hullMesh, matHullRegDecal, [0.84 * S, 0.26 * S], {
        face: '-x', offsetUV: [-0.92 * S, 0.20 * S], surfaceOffset: 0.006, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_transom', sternBulwark, matTransomDecal, [1.05 * S, 0.26 * S], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });

    addSocket('driver_seat', chassisPivot, [-0.18 * S, L.cabinBaseY + 0.54 * S, L.cabinZ - 0.12 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0, L.deckY + 0.06 * S, -L.halfL * 0.45], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('thruster_fx', chassisPivot, [0, propY, propZ - 0.14 * S], [0, Math.PI, 0], {
        accepts: ['vfx_trail', 'vfx_thruster']
    });
    if (hasFishingRig && boomHost) {
        addSocket('claw_tip', boomHost, [-0.42 * S, 0.62 * S, -0.78 * S], [0, 0, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }

    addCollider({
        name: 'col_hull_body',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.deckY + L.bulwarkH) * 0.5, 0],
        halfExtents: [L.halfBeam, (L.deckY + L.bulwarkH) * 0.5, L.halfL],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_wheelhouse',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.cabinBaseY + L.cabinRoofY) * 0.5 + 0.05 * S, L.cabinZ + 0.04 * S],
        halfExtents: [L.cabinW * 0.54, (L.cabinRoofY - L.cabinBaseY) * 0.54, L.cabinD * 0.56],
        layer: 'vehicle'
    });
    if (hasFishingRig) {
        addCollider({
            name: 'col_aft_gantry',
            type: 'box',
            parentNode: chassisPivot,
            center: [0, L.deckY + 0.94 * S, -L.halfL + 0.30 * S],
            halfExtents: [L.halfBeam * 0.80, 0.94 * S, 0.34 * S],
            layer: 'vehicle'
        });
    }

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
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.length * 0.72).toFixed(4))
        }
    });
}