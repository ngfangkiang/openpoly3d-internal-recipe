// Asset: highway_ramp | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Modular 6m elevated highway on-ramp with viaduct piers, Jersey barriers, storm drains, and overhead sign gantry.
export const meta = {
    id: 'highway_ramp',
    name: 'Modular Highway On-Ramp',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'elevated_ramp', 'tiling_surface'],
    sceneTags: ['highway', 'ramp', 'overpass', 'road', 'city', 'urban', 'asphalt', 'concrete', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'cyber_expressway', 'weathered_viaduct'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampRise: { type: 'number', group: 'proportion', default: 1.5, min: 1.0, max: 2.0, step: 0.25 },
        barrierHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        dashCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGantryAndLamps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Highway Ramp', values: { colorway: 'metro_concrete', accentColor: '', rampRise: 1.5, barrierHeight: 0.62, dashCount: 3, hasGantryAndLamps: true, nightMode: false } },
        compact_min: { label: 'Low-Grade Open Ramp', values: { colorway: 'metro_concrete', accentColor: '', rampRise: 1.0, barrierHeight: 0.48, dashCount: 2, hasGantryAndLamps: false, nightMode: false } },
        grand_max: { label: 'Steep Viaduct Overpass', values: { colorway: 'weathered_viaduct', accentColor: '', rampRise: 2.0, barrierHeight: 0.78, dashCount: 4, hasGantryAndLamps: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Expressway', values: { colorway: 'cyber_expressway', accentColor: '#00E5FF', rampRise: 1.5, barrierHeight: 0.66, dashCount: 3, hasGantryAndLamps: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Concrete Viaduct', values: { colorway: 'weathered_viaduct', accentColor: '#FF9E2C', rampRise: 1.75, barrierHeight: 0.54, dashCount: 3, hasGantryAndLamps: false, nightMode: false } }
    },
    relatedAssets: ['elevated_highway_straight', 'highway_support_pier', 'city_toll_booth', 'highway_sound_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'cyber_expressway', 'weathered_viaduct'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampRise = clamp(options.rampRise, 1.0, 2.0, 1.5);
    const barrierHeight = clamp(options.barrierHeight, 0.48, 0.78, 0.62);
    const dashCount = clampInt(options.dashCount, 2, 4, 3);
    const hasGantryAndLamps = options.hasGantryAndLamps !== undefined ? Boolean(options.hasGantryAndLamps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampRise, barrierHeight, dashCount, hasGantryAndLamps, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_concrete: {
            road: '#2E333B', concrete: '#8E96A2', concreteDark: '#69717D',
            stripe: '#F2C94C', edgeLine: '#EEF2F7', metal: '#B8C4D0', darkMetal: '#3A414A',
            signBg: '#1E6B45', signBorder: '#EEF5FB', glow: '#FF9E2C', lampGlow: '#FFF2CC'
        },
        cyber_expressway: {
            road: '#1E232C', concrete: '#424B59', concreteDark: '#2E3540',
            stripe: '#00E5FF', edgeLine: '#A6F4FF', metal: '#7C8B9E', darkMetal: '#262C36',
            signBg: '#12263A', signBorder: '#00E5FF', glow: '#00E5FF', lampGlow: '#7AF0FF'
        },
        weathered_viaduct: {
            road: '#3A3E45', concrete: '#9C9486', concreteDark: '#736C61',
            stripe: '#EAB949', edgeLine: '#E6DEC8', metal: '#8E969E', darkMetal: '#3E434A',
            signBg: '#235A3D', signBorder: '#F2EAD8', glow: '#FF9E2C', lampGlow: '#FFE3A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 6.0;
    const halfSnap = snap * 0.5;
    const slopePitch = Math.atan2(rampRise, snap);
    const slopeLen = Math.hypot(snap, rampRise);
    const roadW = 4.2;
    const barrierBaseW = 0.56;
    const totalW = roadW + barrierBaseW * 2;
    const deckBaseY = 0.22;
    const slabThick = 0.34;
    const asphaltThick = 0.08;
    const curbH = 0.14;
    const pierZ = 1.65;
    const gantryZ = 0.85;
    const bevelZ = 0.010;

    const L = strictLayout({
        snap, halfSnap, rampRise, slopePitch, slopeLen,
        roadW, barrierBaseW, totalW, deckBaseY, slabThick, asphaltThick,
        curbH, barrierHeight, dashCount, pierZ, gantryZ, bevelZ,
        pierClearH: Math.max(0.45, deckBaseY + ((pierZ + halfSnap) / snap) * rampRise - slabThick - 0.12),
        gantryY: deckBaseY + ((gantryZ + halfSnap) / snap) * rampRise + curbH + barrierHeight
    });

    const rampY = (z) => L.deckBaseY + ((z + L.halfSnap) / L.snap) * L.rampRise;
    const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.5;

    const matRoad = makeMat('mat_ramp_asphalt', 'stone_mineral', {
        color: pal.road, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_ramp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matConcreteDark = makeMat('mat_ramp_concrete_dark', 'secondary_trim', {
        color: pal.concreteDark, roughness: 0.86, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matStripe = makeMat('mat_ramp_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.56, metalness: 0.02
    });
    const matEdgeLine = makeMat('mat_ramp_edge_line', 'primary_surface', {
        color: pal.edgeLine, roughness: 0.58, metalness: 0.02
    });
    const matMetal = makeMat('mat_ramp_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_ramp_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSignBoard = makeMat('mat_gantry_sign_board', 'secondary_trim', {
        color: pal.signBg, roughness: 0.38, metalness: 0.22
    });
    const matGlow = makeMat('mat_ramp_reflector', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matLampLens = makeMat('mat_lamp_lens', 'emissive_core', {
        color: pal.lampGlow, roughness: 0.12, metalness: 0.06,
        emissive: pal.lampGlow, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.lampGlow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.lampGlow, nightEmissiveIntensity: 1.45
    });

    const signDecalMat = makeCanvasDecal('mat_highway_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.signBorder;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(28, 28, 128, 48);
        ctx.fillStyle = '#1B2028';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXIT 42', 92, 53, 118);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('METRO EXPWY', 176, 62, 308);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = '#DCE8F5';
        ctx.fillText('ON-RAMP  MERGE', 176, 114, 308);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 148);
        ctx.lineTo(w * 0.5 + 34, 192);
        ctx.lineTo(w * 0.5 + 14, 192);
        ctx.lineTo(w * 0.5 + 14, 228);
        ctx.lineTo(w * 0.5 - 14, 228);
        ctx.lineTo(w * 0.5 - 14, 192);
        ctx.lineTo(w * 0.5 - 34, 192);
        ctx.closePath();
        ctx.fill();
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.08,
        transparent: false, polygonOffset: true,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#DCE8F5', nightEmissiveIntensity: 0.28
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_asphalt) matByName.mat_ramp_asphalt.color.set(p.road);
        if (matByName.mat_ramp_concrete) matByName.mat_ramp_concrete.color.set(p.concrete);
        if (matByName.mat_ramp_concrete_dark) matByName.mat_ramp_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_ramp_stripe) matByName.mat_ramp_stripe.color.set(p.stripe);
        if (matByName.mat_ramp_edge_line) matByName.mat_ramp_edge_line.color.set(p.edgeLine);
        if (matByName.mat_ramp_metal) matByName.mat_ramp_metal.color.set(p.metal);
        if (matByName.mat_ramp_dark_metal) matByName.mat_ramp_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_gantry_sign_board) matByName.mat_gantry_sign_board.color.set(p.signBg);
        if (matByName.mat_ramp_reflector) {
            matByName.mat_ramp_reflector.color.set(g);
            setDayEmissive(matByName.mat_ramp_reflector, g, 0.25);
            setNightEmissive(matByName.mat_ramp_reflector, g, 1.50);
        }
        if (matByName.mat_lamp_lens) {
            matByName.mat_lamp_lens.color.set(p.lampGlow);
            setDayEmissive(matByName.mat_lamp_lens, p.lampGlow, 0.20);
            setNightEmissive(matByName.mat_lamp_lens, p.lampGlow, 1.45);
        }
    });

    const uMin = -L.halfSnap + L.bevelZ;
    const uMax = L.halfSnap - L.bevelZ;
    const abutEndZ = -1.25;
    const yEntryTop = rampY(-L.halfSnap);
    const yExitTop = rampY(L.halfSnap);
    const yAbutBot = Math.max(0.02, rampY(abutEndZ) - L.slabThick);

    const subdeckPts = [
        [uMin, 0.0],
        [abutEndZ, 0.0],
        [abutEndZ + 0.35, yAbutBot],
        [uMax, yExitTop - L.slabThick],
        [uMax, yExitTop - L.asphaltThick + 0.015],
        [uMin, yEntryTop - L.asphaltThick + 0.015]
    ];
    const subdeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(subdeckPts, L.totalW - 0.02, L.bevelZ, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));
    const subdeckMesh = markNamedPart(makeMesh('ramp_concrete_subdeck', subdeckGeo, matConcrete));
    animGroup.add(subdeckMesh);

    const girderPts = [
        [abutEndZ + 0.20, Math.max(0.04, yAbutBot - 0.14)],
        [uMax - 0.04, yExitTop - L.slabThick - 0.20],
        [uMax - 0.04, yExitTop - L.slabThick + 0.03],
        [abutEndZ + 0.20, yAbutBot + 0.03]
    ];
    const girderGeo = makeBeveledExtrude(girderPts, L.roadW - 0.65, 0.012, { axis: 'x', bevelSegments: 2 });
    const girderMesh = markNamedPart(makeMesh('ramp_box_girder', girderGeo, matConcreteDark));
    animGroup.add(girderMesh);

    const asphaltPts = [
        [uMin, yEntryTop - L.asphaltThick],
        [uMax, yExitTop - L.asphaltThick],
        [uMax, yExitTop],
        [uMin, yEntryTop]
    ];
    const asphaltGeo = makeBeveledExtrude(asphaltPts, L.roadW, L.bevelZ, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    });
    const asphaltMesh = markNamedPart(makeMesh('ramp_asphalt_deck', asphaltGeo, matRoad));
    animGroup.add(asphaltMesh);

    const pierTopY = rampY(L.pierZ) - L.slabThick - 0.18;
    const capH = 0.24;
    const capBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.10, capH, 0.64, 0.024, { segments: 2, smoothness: smoothVal }));
    const capBeam = markNamedPart(makeMesh('viaduct_pier_cap', capBeamGeo, matConcrete));
    capBeam.position.set(0, pierTopY - capH * 0.5 + 0.04, L.pierZ);
    animGroup.add(capBeam);

    const colH = Math.max(0.32, pierTopY - capH + 0.06);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, colH + 0.06, 0.52, 0.04, { segments: 2, smoothness: smoothVal, taper: 0.90 }));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.18, 0.80, 0.025, { segments: 2, smoothness: smoothVal }));
    const bearingGeo = makeRoundedBox(0.46, 0.12, 0.44, 0.012, { segments: 1, smoothness: 2.6 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.roadW * 0.5 - 0.62);
        const col = markNamedPart(makeMesh(`viaduct_pier_${tag}`, colGeo, matConcrete));
        col.position.set(px, colH * 0.5, L.pierZ);
        animGroup.add(col);

        const foot = makeMesh(`viaduct_footing_${tag}`, footGeo, matConcreteDark);
        foot.position.set(px, 0.09, L.pierZ);
        animGroup.add(foot);

        const pad = makeMesh(`viaduct_bearing_${tag}`, bearingGeo, matDarkMetal);
        pad.position.set(px, pierTopY + 0.08, L.pierZ);
        animGroup.add(pad);
    }
    colGeo.dispose(); footGeo.dispose(); bearingGeo.dispose();

    const abutTrimGeo = makeRoundedBox(L.totalW + 0.04, 0.18, 0.28, 0.018, { segments: 1, smoothness: smoothVal });
    const abutTrim = makeMesh('ramp_abutment_collar', abutTrimGeo, matConcreteDark);
    abutTrim.position.set(0, 0.09, abutEndZ + 0.04);
    animGroup.add(abutTrim);

    const rungGeo = makeRoundedBox(0.28, 0.028, 0.036, 0.006, 1, 2.6);
    const rungCount = Math.max(2, Math.floor(colH / 0.34));
    for (let i = 0; i < rungCount; i++) {
        const ry = 0.28 + i * 0.30;
        if (ry < colH - 0.10) {
            const rung = makeMesh(`pier_ladder_rung_${i + 1}`, rungGeo, matDarkMetal);
            rung.position.set(L.roadW * 0.5 - 0.62, ry, L.pierZ - 0.26);
            animGroup.add(rung);
        }
    }
    rungGeo.dispose();

    const curbPts = [
        [uMin, yEntryTop - 0.04],
        [uMax, yExitTop - 0.04],
        [uMax, yExitTop + L.curbH],
        [uMin, yEntryTop + L.curbH]
    ];
    const curbGeo = makeBeveledExtrude(curbPts, L.barrierBaseW, L.bevelZ, { axis: 'x', bevelSegments: 2 });

    const jerseyLowH = L.barrierHeight * 0.36;
    const jerseyLowPts = [
        [uMin, yEntryTop + L.curbH - 0.02],
        [uMax, yExitTop + L.curbH - 0.02],
        [uMax, yExitTop + L.curbH + jerseyLowH],
        [uMin, yEntryTop + L.curbH + jerseyLowH]
    ];
    const jerseyLowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jerseyLowPts, 0.38, L.bevelZ, { axis: 'x', bevelSegments: 2 }));

    const jerseyTopPts = [
        [uMin, yEntryTop + L.curbH + jerseyLowH - 0.02],
        [uMax, yExitTop + L.curbH + jerseyLowH - 0.02],
        [uMax, yExitTop + L.curbH + L.barrierHeight],
        [uMin, yEntryTop + L.curbH + L.barrierHeight]
    ];
    const jerseyTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jerseyTopPts, 0.22, L.bevelZ, { axis: 'x', bevelSegments: 2 }));

    const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.085, L.slopeLen - 0.04, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const railPostGeo = makeRoundedBox(0.055, 0.26, 0.055, 0.008, 1, 2.6);
    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.50, 0.038, 0.034, 0.006, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.075, 0.024, 0.075, 0.006, 1, 2.6);
    const edgeLineGeo = makeRoundedBox(0.11, 0.022, L.slopeLen - 0.08, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const beaconGeo = makeRoundedBox(0.045, 0.095, 0.08, 0.008, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 + L.barrierBaseW * 0.5);
        const barrierX = sgn * (L.roadW * 0.5 + L.barrierBaseW * 0.5 + 0.06);

        const curb = markNamedPart(makeMesh(`ramp_curb_${tag}`, curbGeo, matConcrete));
        curb.position.set(curbX, 0, 0);
        animGroup.add(curb);

        const jLow = markNamedPart(makeMesh(`ramp_jersey_base_${tag}`, jerseyLowGeo, matConcrete));
        jLow.position.set(barrierX, 0, 0);
        animGroup.add(jLow);

        const jTop = markNamedPart(makeMesh(`ramp_jersey_wall_${tag}`, jerseyTopGeo, matConcrete));
        jTop.position.set(barrierX + sgn * 0.04, 0, 0);
        animGroup.add(jTop);

        const railBeam = markNamedPart(makeMesh(`ramp_guardrail_${tag}`, railBeamGeo, matMetal));
        railBeam.position.set(barrierX + sgn * 0.04, rampY(0) + L.curbH + L.barrierHeight + 0.16, 0);
        railBeam.rotation.x = -L.slopePitch;
        animGroup.add(railBeam);

        for (const pz of [-2.2, -0.75, 0.75, 2.2]) {
            const post = makeMesh(`ramp_rail_post_${tag}_${pz}`, railPostGeo, matDarkMetal);
            post.position.set(barrierX + sgn * 0.04, rampY(pz) + L.curbH + L.barrierHeight + 0.08, pz);
            animGroup.add(post);
        }

        const edgeLine = makeMesh(`ramp_edge_line_${tag}`, edgeLineGeo, matEdgeLine);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.24), rampY(0) + 0.007, 0);
        edgeLine.rotation.x = -L.slopePitch;
        animGroup.add(edgeLine);

        const drainZ = sgn > 0 ? -1.45 : 1.15;
        const drain = markNamedPart(makeMesh(`ramp_storm_drain_${tag}`, drainGeo, matDarkMetal));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), rampY(drainZ) - 0.016, drainZ);
        drain.rotation.x = -L.slopePitch;
        animGroup.add(drain);

        for (const rz of [-2.0, 0, 2.0]) {
            const ce = makeMesh(`ramp_cateye_${tag}_${rz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.09), rampY(rz) + 0.010, rz);
            ce.rotation.x = -L.slopePitch;
            animGroup.add(ce);

            const beacon = makeMesh(`barrier_reflector_${tag}_${rz}`, beaconGeo, matGlow, false);
            beacon.position.set(barrierX - sgn * 0.075, rampY(rz) + L.curbH + L.barrierHeight * 0.68, rz);
            animGroup.add(beacon);
        }
    }
    curbGeo.dispose(); jerseyLowGeo.dispose(); jerseyTopGeo.dispose();
    railBeamGeo.dispose(); railPostGeo.dispose(); drainGeo.dispose();
    catEyeGeo.dispose(); edgeLineGeo.dispose(); beaconGeo.dispose();

    const dashLen = (L.slopeLen / L.dashCount) * 0.48;
    const dashGeo = makeRoundedBox(0.14, 0.022, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < L.dashCount; i++) {
        const dz = -L.halfSnap + (i + 0.5) * (L.snap / L.dashCount);
        const dash = makeMesh(`ramp_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, rampY(dz) + 0.007, dz);
        dash.rotation.x = -L.slopePitch;
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const chevBarGeo = makeRoundedBox(0.56, 0.022, 0.14, 0.004, 1, 2.6);
    for (const cz of [-1.75, 1.55]) {
        for (const sgn of [-1, 1]) {
            const bar = makeMesh(`ramp_merge_chevron_${cz}_${sgn > 0 ? 'l' : 'r'}`, chevBarGeo, matEdgeLine);
            bar.position.set(sgn * 0.20 + (cz < 0 ? -0.95 : 0.95), rampY(cz) + 0.007, cz);
            bar.rotation.order = 'XYZ';
            bar.rotation.set(-L.slopePitch, sgn * 0.62, 0);
            animGroup.add(bar);
        }
    }
    chevBarGeo.dispose();

    const jointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.06, 0.026, 0.16, 0.005, 1, 2.6));
    for (const [jTag, jz] of [['entry', -L.halfSnap + 0.14], ['exit', L.halfSnap - 0.14]]) {
        const jStrip = markNamedPart(makeMesh(`ramp_expansion_joint_${jTag}`, jointGeo, matMetal));
        jStrip.position.set(0, rampY(jz) + 0.006, jz);
        jStrip.rotation.x = -L.slopePitch;
        animGroup.add(jStrip);
    }
    jointGeo.dispose();

    const callboxZ = -1.65;
    const callboxX = -(L.roadW * 0.5 + L.barrierBaseW * 0.5 + 0.06);
    const callboxY = rampY(callboxZ) + L.curbH + L.barrierHeight;
    const callboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.42, 0.22, 0.018, 2, 2.5));
    const callbox = markNamedPart(makeMesh('highway_callbox', callboxGeo, matStripe));
    callbox.position.set(callboxX - 0.02, callboxY + 0.18, callboxZ);
    animGroup.add(callbox);

    const callboxBeacon = makeMesh('highway_callbox_beacon', makeRoundedBox(0.09, 0.09, 0.09, 0.02, 1, 2.4), matGlow, false);
    callboxBeacon.position.set(callboxX - 0.02, callboxY + 0.42, callboxZ);
    animGroup.add(callboxBeacon);

    if (hasGantryAndLamps) {
        const gantrySpanHalfX = L.roadW * 0.5 + L.barrierBaseW * 0.5 + 0.10;
        const gantryH = 3.25;
        const trussTopY = L.gantryY + gantryH;
        const trussBotY = trussTopY - 0.46;
        const colBaseGeo = makeRoundedBox(0.32, 0.10, 0.34, 0.012, 1, 2.6);
        const gantryColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, gantryH + 0.08, 0.18, 0.022, 2, smoothVal));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * gantrySpanHalfX;
            const gBase = makeMesh(`gantry_baseplate_${tag}`, colBaseGeo, matDarkMetal);
            gBase.position.set(gx, L.gantryY + 0.02, L.gantryZ);
            animGroup.add(gBase);

            const gCol = markNamedPart(makeMesh(`gantry_column_${tag}`, gantryColGeo, matMetal));
            gCol.position.set(gx, L.gantryY + gantryH * 0.5, L.gantryZ);
            animGroup.add(gCol);
        }
        colBaseGeo.dispose(); gantryColGeo.dispose();

        const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(gantrySpanHalfX * 2 + 0.22, 0.11, 0.14, 0.014, 1, 2.6));
        const topChord = markNamedPart(makeMesh('gantry_truss_top', chordGeo, matMetal));
        topChord.position.set(0, trussTopY, L.gantryZ);
        animGroup.add(topChord);

        const botChord = markNamedPart(makeMesh('gantry_truss_bot', chordGeo, matMetal));
        botChord.position.set(0, trussBotY, L.gantryZ);
        animGroup.add(botChord);
        chordGeo.dispose();

        const bayCount = 6;
        const bayW = (gantrySpanHalfX * 2 - 0.32) / bayCount;
        for (let i = 0; i < bayCount; i++) {
            const x0 = -(gantrySpanHalfX - 0.16) + i * bayW;
            const x1 = x0 + bayW;
            const yA = i % 2 === 0 ? trussBotY : trussTopY;
            const yB = i % 2 === 0 ? trussTopY : trussBotY;
            makeStrutBetween(`gantry_web_${i + 1}`, [x0, yA, L.gantryZ], [x1, yB, L.gantryZ], 0.028, matDarkMetal, {
                embed: 0.02, radialSeg: 6, parent: animGroup
            });
        }

        const signW = 2.65;
        const signH = 1.24;
        const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.09, 0.018, 2, 2.6));
        const signBoard = markNamedPart(makeMesh('gantry_sign_board', signBoardGeo, matSignBoard));
        signBoard.position.set(0, (trussTopY + trussBotY) * 0.5 - 0.06, L.gantryZ - 0.13);
        animGroup.add(signBoard);

        mountSurfaceDecal('gantry_sign_face', signBoard, signDecalMat, [signW - 0.08, signH - 0.08], {
            face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
        });

        const bracketGeo = makeRoundedBox(0.10, 0.64, 0.14, 0.010, 1, 2.6);
        for (const bx of [-0.88, 0.88]) {
            const br = makeMesh(`gantry_sign_bracket_${bx > 0 ? 'l' : 'r'}`, bracketGeo, matDarkMetal);
            br.position.set(bx, (trussTopY + trussBotY) * 0.5 - 0.04, L.gantryZ - 0.04);
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const lampHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.11, 0.24, 0.024, 2, smoothVal));
        const lampLensGeo = makeRoundedBox(0.38, 0.036, 0.16, 0.008, 1, 2.4);
        const lampSpecs = [
            { sgn: 1, tag: 'l', lz: -1.35 },
            { sgn: -1, tag: 'r', lz: 2.05 }
        ];
        for (const ls of lampSpecs) {
            const lx = ls.sgn * (L.roadW * 0.5 + L.barrierBaseW * 0.5 + 0.10);
            const ly = rampY(ls.lz) + L.curbH + L.barrierHeight;
            const polePts = [
                [lx, ly - 0.04, ls.lz],
                [lx, ly + 2.35, ls.lz],
                [lx - ls.sgn * 0.16, ly + 2.86, ls.lz],
                [lx - ls.sgn * 0.96, ly + 2.98, ls.lz]
            ];
            const poleGeo = makeTaperedTube(polePts, [0.062, 0.048, 0.038, 0.032], 12, 8, { capEnds: true });
            const pole = markNamedPart(makeMesh(`highway_lamp_pole_${ls.tag}`, poleGeo, matMetal));
            animGroup.add(pole);

            const head = markNamedPart(makeMesh(`highway_lamp_head_${ls.tag}`, lampHeadGeo, matDarkMetal));
            head.position.set(lx - ls.sgn * 1.12, ly + 2.97, ls.lz);
            animGroup.add(head);

            const lens = makeMesh(`highway_lamp_lens_${ls.tag}`, lampLensGeo, matLampLens, false);
            lens.position.set(lx - ls.sgn * 1.12, ly + 2.91, ls.lz);
            animGroup.add(lens);
        }
        lampHeadGeo.dispose(); lampLensGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, yEntryTop, -L.halfSnap], [L.slopePitch, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, yExitTop, L.halfSnap], [-L.slopePitch, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_ramp_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, rampY(0) - L.slabThick * 0.5, 0],
        rot: [-L.slopePitch, 0, 0],
        halfExtents: [L.totalW * 0.5, L.slabThick * 0.5, L.slopeLen * 0.5],
        layer: 'terrain'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_ramp_barrier_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (L.roadW * 0.5 + L.barrierBaseW * 0.5 + 0.04), rampY(0) + L.curbH + L.barrierHeight * 0.5, 0],
            rot: [-L.slopePitch, 0, 0],
            halfExtents: [L.barrierBaseW * 0.45, (L.curbH + L.barrierHeight) * 0.5, L.slopeLen * 0.5],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_viaduct_piers',
        type: 'box',
        parentNode: animGroup,
        center: [0, pierTopY * 0.5, L.pierZ],
        halfExtents: [L.roadW * 0.5 - 0.15, Math.max(0.25, pierTopY * 0.5), 0.42],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}