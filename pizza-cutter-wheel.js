// Asset: pizza_cutter_wheel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan culinary pizza cutter wheel with rolling X-axis blade_pivot, sculpted yoke, optional thumb guard, and ergonomic handle.

export const meta = {
    id: 'pizza_cutter_wheel',
    name: 'Artisan Pizza Cutter Wheel',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_tool', 'rolling_blade'],
    sceneTags: ['pizza', 'cutter', 'wheel', 'kitchen', 'culinary', 'utensil', 'food', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_walnut', options: ['classic_walnut', 'pizzeria_red', 'matte_obsidian', 'brass_artisan'] },
        bladeStyle: { type: 'select', group: 'structure', default: 'smooth', options: ['smooth', 'fluted', 'vented'] },
        hasThumbGuard: { type: 'boolean', group: 'structure', default: true },
        wheelSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        handleLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Walnut Cutter', values: { colorway: 'classic_walnut', bladeStyle: 'smooth', hasThumbGuard: true, wheelSize: 1.0, handleLength: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Personal Bistro Wheel', values: { colorway: 'pizzeria_red', bladeStyle: 'smooth', hasThumbGuard: false, wheelSize: 0.85, handleLength: 0.85, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Master Deep-Dish Slicer', values: { colorway: 'brass_artisan', bladeStyle: 'vented', hasThumbGuard: true, wheelSize: 1.2, handleLength: 1.18, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Late-Night Pizzeria Pro', values: { colorway: 'matte_obsidian', bladeStyle: 'vented', hasThumbGuard: true, wheelSize: 1.05, handleLength: 1.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fluted Crust & Ravioli Wheel', values: { colorway: 'pizzeria_red', bladeStyle: 'fluted', hasThumbGuard: false, wheelSize: 0.95, handleLength: 1.1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wood_fired_pepperoni_pizza', 'artisan_wooden_pizza_peel', 'italian_olive_oil_cruet', 'parmesan_cheese_grater'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_walnut', 'pizzeria_red', 'matte_obsidian', 'brass_artisan'], 'classic_walnut');
    const bladeStyle = pick(options.bladeStyle, ['smooth', 'fluted', 'vented'], 'smooth');
    const hasThumbGuard = options.hasThumbGuard !== undefined ? Boolean(options.hasThumbGuard) : true;
    const wheelSize = clamp(options.wheelSize, 0.85, 1.2, 1.0);
    const handleLength = clamp(options.handleLength, 0.85, 1.2, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, bladeStyle, hasThumbGuard, wheelSize, handleLength, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_walnut: { handle: '#7E4F2B', trim: '#D4A24C', steel: '#CFD8E2', pad: '#363A40', accent: '#FF9E2C' },
        pizzeria_red: { handle: '#C93B4B', trim: '#E2E8F0', steel: '#D8E0E8', pad: '#2E333B', accent: '#FF9E2C' },
        matte_obsidian: { handle: '#343A42', trim: '#B8C4D0', steel: '#C2CCD6', pad: '#1F2329', accent: '#00E5FF' },
        brass_artisan: { handle: '#5C3A21', trim: '#DDA94B', steel: '#DCE4EC', pad: '#453123', accent: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_walnut;

    const rWheel = 0.095 * wheelSize * S;
    const handleL = 0.22 * handleLength * S;
    const rHandle = 0.027 * S;
    const wheelY = rWheel;
    const wheelZ = 0.14 * S;
    const neckY = wheelY + rWheel * 0.24;
    const neckZ = wheelZ - rWheel - 0.036 * S;
    const pommelY = rHandle + 0.008 * S;
    const handlePitch = Math.atan2(Math.max(0.015 * S, neckY - pommelY), handleL);

    const L = strictLayout({
        S, rWheel, handleL, rHandle, wheelY, wheelZ, neckY, neckZ, pommelY, handlePitch,
        rHub: rWheel * 0.30,
        hubHalfX: 0.010 * S,
        yokeHalfX: 0.018 * S,
        rNeck: 0.017 * S,
        rPommel: 0.019 * S,
        rMedallion: 0.014 * S
    });

    const matSteel = makeMat('mat_cutter_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_x', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_cutter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matHandle = makeMat('mat_cutter_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.74, metalness: 0.02,
        microKind: colorway === 'matte_obsidian' ? 'rubber' : 'wood', aoMode: 'warm'
    });
    const matPad = makeMat('mat_cutter_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_cutter_accent', 'emissive_core', {
        color: pal.accent, roughness: 0.16, metalness: 0.12,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_cutter_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#2B231D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E5B95C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.24);
        ctx.lineTo(cx - r * 0.36, cy + r * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#C93B4B';
        for (const [px, py] of [[0, -0.10], [-0.12, 0.08], [0.12, 0.08]]) {
            ctx.beginPath();
            ctx.arc(cx + px * r, cy + py * r, r * 0.07, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIZZERIA', cx, cy + r * 0.46, r * 1.18);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_walnut;
        if (matByName.mat_cutter_handle) matByName.mat_cutter_handle.color.set(p.handle);
        if (matByName.mat_cutter_trim) matByName.mat_cutter_trim.color.set(p.trim);
        if (matByName.mat_cutter_steel) matByName.mat_cutter_steel.color.set(p.steel);
        if (matByName.mat_cutter_pad) matByName.mat_cutter_pad.color.set(p.pad);
        if (matByName.mat_cutter_accent) {
            matByName.mat_cutter_accent.color.set(p.accent);
            setDayEmissive(matByName.mat_cutter_accent, p.accent, 0.12);
            setNightEmissive(matByName.mat_cutter_accent, p.accent, 1.45);
        }
    });

    // ---- 1. Rolling Blade Wheel Assembly (wheel_pivot) ----
    const wheelPivot = mountPivotAtLocal('wheel_pivot', animGroup, [0, L.wheelY, L.wheelZ], {
        role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 20, spinAxis: 'x' }
    });

    const segWheel = lodSeg(32, 18);
    if (bladeStyle === 'smooth') {
        const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.hubHalfX], [L.rHub, -L.hubHalfX], [L.rHub * 1.12, -0.0052 * S],
            [L.rWheel * 0.68, -0.0052 * S], [L.rWheel * 0.72, -0.0038 * S],
            [L.rWheel * 0.78, -0.0048 * S], [L.rWheel, -0.0010 * S],
            [L.rWheel, 0.0010 * S], [L.rWheel * 0.78, 0.0048 * S],
            [L.rWheel * 0.72, 0.0038 * S], [L.rWheel * 0.68, 0.0052 * S],
            [L.rHub * 1.12, 0.0052 * S], [L.rHub, L.hubHalfX], [0, L.hubHalfX]
        ], segWheel));
        const discMesh = makeMesh('cutter_blade_disc', discGeo, matSteel);
        discMesh.rotation.z = -Math.PI * 0.5;
        wheelPivot.add(markNamedPart(discMesh));
        discGeo.dispose();
    } else if (bladeStyle === 'fluted') {
        const flutePts = [];
        const fluteSegs = lodSeg(84, 48);
        for (let i = 0; i < fluteSegs; i++) {
            const a = (i / fluteSegs) * Math.PI * 2;
            const r = L.rWheel * (0.935 + 0.065 * Math.cos(24 * a));
            flutePts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        const fluteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flutePts, 0.006 * S, 0.0022 * S, {
            axis: 'x', bevelSegments: 2, cornerRadius: 0.0018 * S
        }));
        wheelPivot.add(markNamedPart(makeMesh('cutter_blade_disc', fluteGeo, matSteel)));
        fluteGeo.dispose();

        const hubCoreGeo = makeLatheProfile([
            [0, -L.hubHalfX], [L.rHub, -L.hubHalfX], [L.rHub * 1.18, -0.004 * S],
            [L.rHub * 1.18, 0.004 * S], [L.rHub, L.hubHalfX], [0, L.hubHalfX]
        ], lodSeg(20, 12));
        const hubCore = makeMesh('cutter_blade_hub_core', hubCoreGeo, matSteel);
        hubCore.rotation.z = -Math.PI * 0.5;
        wheelPivot.add(hubCore);
        hubCoreGeo.dispose();
    } else {
        const outerPts = [];
        const outerSegs = lodSeg(32, 20);
        for (let i = 0; i < outerSegs; i++) {
            const a = (i / outerSegs) * Math.PI * 2;
            outerPts.push([Math.cos(a) * L.rWheel * 0.84, Math.sin(a) * L.rWheel * 0.84]);
        }
        const holes = [];
        const holeSegs = lodSeg(12, 8);
        const rHoleOrbit = L.rWheel * 0.56;
        const rHole = L.rWheel * 0.135;
        for (let h = 0; h < 6; h++) {
            const ha = (h / 6) * Math.PI * 2;
            const hcx = Math.cos(ha) * rHoleOrbit, hcy = Math.sin(ha) * rHoleOrbit;
            const holePts = [];
            for (let k = 0; k < holeSegs; k++) {
                const ka = -(k / holeSegs) * Math.PI * 2;
                holePts.push([hcx + Math.cos(ka) * rHole, hcy + Math.sin(ka) * rHole]);
            }
            holes.push(holePts);
        }
        const webGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, 0.0065 * S, 0.0018 * S, {
            axis: 'x', bevelSegments: 2, holes
        }));
        wheelPivot.add(markNamedPart(makeMesh('cutter_blade_disc', webGeo, matSteel)));
        webGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rWheel * 0.78, -0.0052 * S], [L.rWheel, -0.0010 * S],
            [L.rWheel, 0.0010 * S], [L.rWheel * 0.78, 0.0052 * S],
            [L.rWheel * 0.78, -0.0052 * S]
        ], segWheel));
        const rimMesh = makeMesh('cutter_blade_rim', rimGeo, matSteel);
        rimMesh.rotation.z = -Math.PI * 0.5;
        wheelPivot.add(rimMesh);
        rimGeo.dispose();
    }

    const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHub * 0.82, 0], [L.rHub * 0.76, 0.0042 * S],
        [L.rHub * 0.42, 0.0058 * S], [0, 0.0058 * S]
    ], lodSeg(16, 10)));
    const jewelGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cap = makeMesh(`wheel_hub_cap_${side}`, hubCapGeo, matTrim);
        cap.position.set(sgn * (L.hubHalfX - 0.001 * S), 0, 0);
        cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        wheelPivot.add(cap);

        const jewel = makeMesh(`wheel_hub_jewel_${side}`, jewelGeo, matAccent, false);
        jewel.position.set(sgn * (L.yokeHalfX + 0.0095 * S), 0, 0);
        jewel.scale.set(0.55, 1, 1);
        wheelPivot.add(jewel);
    }
    hubCapGeo.dispose();
    jewelGeo.dispose();

    const hubRivetGeo = new THREE.SphereGeometry(0.0036 * S, 7, 5);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ry = Math.cos(a) * L.rHub * 0.58;
        const rz = Math.sin(a) * L.rHub * 0.58;
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const riv = makeMesh(`wheel_hub_rivet_${side}_${i + 1}`, hubRivetGeo, matSteel);
            riv.position.set(sgn * (L.hubHalfX + 0.0038 * S), ry, rz);
            riv.scale.set(0.6, 1, 1);
            wheelPivot.add(riv);
        }
    }
    hubRivetGeo.dispose();

    // ---- 2. Sculpted U-Yoke Fork & Axle Bridge ----
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const yokePts = [
            [sgn * L.yokeHalfX, L.wheelY, L.wheelZ],
            [sgn * (L.yokeHalfX + 0.002 * S), L.wheelY + L.rWheel * 0.24, L.wheelZ - L.rWheel * 0.54],
            [sgn * (L.yokeHalfX + 0.003 * S), L.wheelY + L.rWheel * 0.34, L.wheelZ - L.rWheel - 0.016 * S],
            [sgn * 0.011 * S, L.neckY, L.neckZ + 0.012 * S],
            [0, L.neckY, L.neckZ - 0.012 * S]
        ];
        const yokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            yokePts,
            [0.011 * S, 0.010 * S, 0.010 * S, 0.011 * S, 0.012 * S],
            lodSeg(18, 12), lodSeg(8, 6),
            { profile: 'strap', aspect: 0.44, widthHint: [0, 1, 0] }
        ));
        animGroup.add(markNamedPart(makeMesh(`yoke_arm_${side}`, yokeGeo, matSteel)));
        yokeGeo.dispose();
    }

    const axlePinGeo = makeLatheProfile([
        [0, -L.yokeHalfX - 0.005 * S], [0.009 * S, -L.yokeHalfX - 0.005 * S],
        [0.009 * S, L.yokeHalfX + 0.005 * S], [0, L.yokeHalfX + 0.005 * S]
    ], lodSeg(12, 8));
    const axlePin = makeMesh('yoke_axle_pin', axlePinGeo, matTrim);
    axlePin.position.set(0, L.wheelY, L.wheelZ);
    axlePin.rotation.z = -Math.PI * 0.5;
    animGroup.add(axlePin);
    axlePinGeo.dispose();

    const axleNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.0135 * S, 0], [0.0125 * S, 0.0055 * S], [0.0075 * S, 0.0075 * S], [0, 0.0075 * S]
    ], 6));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const nut = makeMesh(`yoke_axle_nut_${side}`, axleNutGeo, matTrim);
        nut.position.set(sgn * (L.yokeHalfX + 0.002 * S), L.wheelY, L.wheelZ);
        nut.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(nut);
    }
    axleNutGeo.dispose();

    const stemCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.036 * S, 0.008 * S, 2, 2.35));
    const stemCollar = makeMesh('yoke_stem_collar', stemCollarGeo, matSteel);
    stemCollar.position.set(0, L.neckY, L.neckZ + 0.006 * S);
    animGroup.add(markNamedPart(stemCollar));
    stemCollarGeo.dispose();

    // ---- 3. Ergonomic Handle Assembly ----
    const handleGroup = makeGroup('handle_assembly');
    handleGroup.position.set(0, L.neckY, L.neckZ);
    handleGroup.rotation.x = -L.handlePitch;
    animGroup.add(handleGroup);

    if (hasThumbGuard) {
        const guardPts = [];
        const gSeg = lodSeg(24, 16);
        for (let i = 0; i < gSeg; i++) {
            const a = (i / gSeg) * Math.PI * 2;
            const gx = Math.cos(a) * 0.030 * S;
            const gy = Math.sin(a) * (Math.sin(a) >= 0 ? 0.044 * S : 0.028 * S) + 0.006 * S;
            guardPts.push([gx, gy]);
        }
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.011 * S, 0.0035 * S, {
            axis: 'z', bevelSegments: 2
        }));
        const guardMesh = makeMesh('thumb_guard_shield', guardGeo, matTrim);
        guardMesh.position.set(0, 0, -0.008 * S);
        handleGroup.add(markNamedPart(guardMesh));
        guardGeo.dispose();

        const thumbPadGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.010 * S, 0.004 * S, 2, 2.4);
        const thumbPad = makeMesh('thumb_guard_pad', thumbPadGeo, matPad);
        thumbPad.position.set(0, 0.026 * S, -0.014 * S);
        thumbPad.rotation.x = 0.16;
        handleGroup.add(thumbPad);
        thumbPadGeo.dispose();

        const guardRivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const gr = makeMesh(`guard_rivet_${side}`, guardRivetGeo, matSteel);
            gr.position.set(sgn * 0.019 * S, 0.004 * S, -0.001 * S);
            handleGroup.add(gr);
        }
        guardRivetGeo.dispose();
    }

    const frontFerruleZ = hasThumbGuard ? 0.014 * S : 0.002 * S;
    const frontFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, frontFerruleZ], [L.rNeck * 1.10, frontFerruleZ],
        [L.rNeck * 1.24, frontFerruleZ + 0.012 * S], [L.rHandle * 0.84, frontFerruleZ + 0.026 * S],
        [0, frontFerruleZ + 0.026 * S]
    ], lodSeg(18, 12), [0.90, 1.0, 1.0]));
    const frontFerrule = makeMesh('handle_front_ferrule', frontFerruleGeo, matTrim);
    frontFerrule.rotation.x = -Math.PI * 0.5;
    handleGroup.add(markNamedPart(frontFerrule));
    frontFerruleGeo.dispose();

    const nightRingZ = frontFerruleZ + 0.026 * S;
    const nightRingGeo = makeLatheProfile([
        [0, nightRingZ], [L.rHandle * 0.88, nightRingZ],
        [L.rHandle * 0.89, nightRingZ + 0.007 * S], [0, nightRingZ + 0.007 * S]
    ], lodSeg(18, 12), [0.90, 1.0, 1.0]);
    const nightRing = makeMesh('handle_night_ring', nightRingGeo, matAccent, false);
    nightRing.rotation.x = -Math.PI * 0.5;
    handleGroup.add(nightRing);
    nightRingGeo.dispose();

    const gripStart = nightRingZ + 0.005 * S;
    const gripEnd = L.handleL - 0.020 * S;
    const gripLen = gripEnd - gripStart;
    const gripGeo = makeLatheProfile([
        [0, gripStart], [L.rHandle * 0.84, gripStart],
        [L.rHandle * 0.94, gripStart + gripLen * 0.16],
        [L.rHandle * 1.06, gripStart + gripLen * 0.45],
        [L.rHandle * 1.00, gripStart + gripLen * 0.76],
        [L.rPommel * 1.02, gripEnd], [0, gripEnd]
    ], lodSeg(20, 14), [0.88, 1.0, 1.0]);
    const gripMesh = makeMesh('handle_main_grip', gripGeo, matHandle);
    gripMesh.rotation.x = -Math.PI * 0.5;
    handleGroup.add(markNamedPart(gripMesh));
    gripGeo.dispose();

    for (const [idx, frac, rFrac] of [[1, 0.24, 1.01], [2, 0.72, 1.03]]) {
        const ringY = gripStart + gripLen * frac;
        const ringGeo = makeLatheProfile([
            [L.rHandle * rFrac * 0.92, ringY - 0.004 * S],
            [L.rHandle * rFrac * 1.02, ringY - 0.003 * S],
            [L.rHandle * rFrac * 1.02, ringY + 0.003 * S],
            [L.rHandle * rFrac * 0.92, ringY + 0.004 * S]
        ], lodSeg(18, 12), [0.88, 1.0, 1.0]);
        const ringMesh = makeMesh(`handle_grip_ring_${idx}`, ringGeo, matPad);
        ringMesh.rotation.x = -Math.PI * 0.5;
        handleGroup.add(ringMesh);
        ringGeo.dispose();
    }

    const tangRivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    for (const [idx, frac, xOff] of [[1, 0.34, 0.91], [2, 0.50, 0.94], [3, 0.66, 0.90]]) {
        const rz = -(gripStart + gripLen * frac);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const tr = makeMesh(`handle_tang_rivet_${side}_${idx}`, tangRivetGeo, matTrim);
            tr.position.set(sgn * L.rHandle * xOff, 0, rz);
            tr.scale.set(0.55, 1.0, 1.0);
            handleGroup.add(tr);
        }
    }
    tangRivetGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripEnd - 0.002 * S], [L.rPommel * 1.08, gripEnd - 0.002 * S],
        [L.rPommel * 1.12, gripEnd + 0.012 * S], [L.rPommel * 0.78, L.handleL + 0.004 * S],
        [0, L.handleL + 0.008 * S]
    ], lodSeg(18, 12), [0.88, 1.0, 1.0]));
    const pommelMesh = makeMesh('handle_pommel_cap', pommelGeo, matTrim);
    pommelMesh.rotation.x = -Math.PI * 0.5;
    handleGroup.add(markNamedPart(pommelMesh));
    pommelGeo.dispose();

    const loopPts = [];
    const loopSegs = lodSeg(16, 10);
    const rLoop = 0.015 * S;
    for (let i = 0; i < loopSegs; i++) {
        const a = (i / loopSegs) * Math.PI * 2;
        loopPts.push([Math.cos(a) * rLoop, 0, -L.handleL - 0.015 * S + Math.sin(a) * rLoop]);
    }
    const loopGeo = bakeConvexEdgeHighlight(makeTaperedTube(loopPts, 0.0042 * S, loopSegs, 8, { closed: true }));
    handleGroup.add(markNamedPart(makeMesh('handle_hang_loop', loopGeo, matSteel)));
    loopGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion * 1.12, 0], [L.rMedallion, 0.0045 * S], [0, 0.0045 * S]
    ], lodSeg(16, 10)));
    const medBase = makeMesh('handle_medallion_base', medGeo, matTrim);
    medBase.position.set(0, L.rHandle * 0.98, -(gripStart + gripLen * 0.48));
    handleGroup.add(medBase);
    medGeo.dispose();

    mountSurfaceDecal('handle_brand_decal', medBase, matCrestDecal, [L.rMedallion * 1.76, L.rMedallion * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0038 * S, parent: handleGroup
    });

    // ---- 4. Sockets & Colliders ----
    addSocket('pickup_center', animGroup, [0, L.wheelY * 0.92, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', handleGroup, [0, 0, -(gripStart + gripLen * 0.5)], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(wheelPivot, { name: 'col_cutter_wheel', type: 'box', parentNode: wheelPivot, layer: 'pickup' });
    addAutoCollider(handleGroup, { name: 'col_cutter_handle', type: 'capsule', axis: 'z', parentNode: handleGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}