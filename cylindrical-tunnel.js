// Asset: cylindrical_tunnel | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m bored cylindrical tunnel segment with ribbed concrete/steel liner, raised walkways,
// recessed storm drains, overhead jet-fan ventilation rig, localized night lighting, and 512px signage.

export const meta = {
    id: 'cylindrical_tunnel',
    name: 'Cylindrical Tunnel',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface'],
    sceneTags: ['tunnel', 'cylindrical', 'bridge', 'road', 'subway', 'underground', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'industrial_steel', 'cyber_bore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.55, max: 1.15, step: 0.15 },
        ribCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSafetyRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Concrete Bore', values: { colorway: 'metro_concrete', accentColor: '', archHeight: 0.85, ribCount: 3, hasSafetyRig: true, nightMode: false } },
        compact_min: { label: 'Low-Clearance Subway', values: { colorway: 'metro_concrete', accentColor: '', archHeight: 0.55, ribCount: 2, hasSafetyRig: false, nightMode: false } },
        grand_max: { label: 'Grand Steel Vault', values: { colorway: 'industrial_steel', accentColor: '', archHeight: 1.15, ribCount: 4, hasSafetyRig: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Bore', values: { colorway: 'cyber_bore', accentColor: '#00E5FF', archHeight: 0.85, ribCount: 4, hasSafetyRig: true, nightMode: true } },
        alt_silhouette: { label: 'Open Service Tube', values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', archHeight: 1.00, ribCount: 3, hasSafetyRig: false, nightMode: false } }
    },
    relatedAssets: ['tunnel_portal_entrance', 'curved_cylindrical_tunnel', 'steel_truss_bridge_span', 'highway_ventilation_shaft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'industrial_steel', 'cyber_bore'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.55, 1.15, 0.85);
    const ribCount = clampInt(options.ribCount, 2, 4, 3);
    const hasSafetyRig = options.hasSafetyRig !== undefined ? Boolean(options.hasSafetyRig) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasSafetyRig, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_concrete: {
            road: '#2E333B', shell: '#7A828E', rib: '#525964', walk: '#929AA6',
            stripe: '#F2C94C', metal: '#B8C4D0', darkMetal: '#3A414A', hazard: '#D97724', glow: '#FF9E2C'
        },
        industrial_steel: {
            road: '#282C33', shell: '#5C6672', rib: '#3D4550', walk: '#6F7782',
            stripe: '#EFE5D4', metal: '#C2CDD8', darkMetal: '#2E353E', hazard: '#D4A24C', glow: '#FF9E2C'
        },
        cyber_bore: {
            road: '#1B2028', shell: '#313946', rib: '#232934', walk: '#3E4756',
            stripe: '#00E5FF', metal: '#8DA0B5', darkMetal: '#1F2530', hazard: '#FF3B6B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        baseW: 5.90,
        roadW: 3.92,
        deckH: 0.20,
        curbH: 0.18,
        walkW: 0.68,
        haunchW: 0.44,
        haunchH: 0.72,
        rInner: 2.50,
        rOuter: 2.86,
        rRibIn: 2.38,
        rRibOut: 2.99,
        archCenterY: 0.20 + archHeight,
        crownTopY: 0.20 + archHeight + 2.86,
        smooth: roleProfile.smoothness || 2.4
    });

    const rL = roleProfile.roughnessLadder || { primary: 0.84, trim: 0.48, metal: 0.26, foliageOrCloth: 0.78, waterOrGlass: 0.14 };

    const matRoad = makeMat('mat_tunnel_road', 'stone_mineral', {
        color: pal.road, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_tunnel_shell', 'stone_mineral', {
        color: pal.shell, roughness: Math.max(0.80, rL.primary), metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRib = makeMat('mat_tunnel_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.56, metalness: 0.16,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matWalk = makeMat('mat_tunnel_walkway', 'stone_mineral', {
        color: pal.walk, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matStripe = makeMat('mat_tunnel_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.54, metalness: 0.04
    });
    const matHazard = makeMat('mat_tunnel_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.44, metalness: 0.08
    });
    const matMetal = makeMat('mat_tunnel_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_tunnel_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82,
        microTexture: true, microKind: 'metal'
    });
    const matGlow = makeMat('mat_tunnel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const clearanceDecalMat = makeCanvasDecal('mat_tunnel_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C94C';
        ctx.lineWidth = 14;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(28, 28, w - 56, 54);
        ctx.fillStyle = '#14181F';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04 · BORE', w * 0.5, 56, w - 72);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 64px sans-serif';
        ctx.fillText('MAX 3.4M', w * 0.5, h * 0.68, w - 72);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.38, metalness: 0.06,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55
    });

    const sosDecalMat = makeCanvasDecal('mat_tunnel_sos_decal', (ctx, w, h) => {
        ctx.fillStyle = '#183C2B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8FFF2';
        ctx.lineWidth = 12;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8FFF2';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOS', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 38px sans-serif';
        ctx.fillText('EXIT ->', w * 0.5, h * 0.74, w - 48);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.34, metalness: 0.04,
        dayEmissive: '#90FFD0', dayEmissiveIntensity: 0.12,
        nightEmissive: '#38FF9C', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tunnel_road) matByName.mat_tunnel_road.color.set(p.road);
        if (matByName.mat_tunnel_shell) matByName.mat_tunnel_shell.color.set(p.shell);
        if (matByName.mat_tunnel_rib) matByName.mat_tunnel_rib.color.set(p.rib);
        if (matByName.mat_tunnel_walkway) matByName.mat_tunnel_walkway.color.set(p.walk);
        if (matByName.mat_tunnel_stripe) matByName.mat_tunnel_stripe.color.set(p.stripe);
        if (matByName.mat_tunnel_hazard) matByName.mat_tunnel_hazard.color.set(p.hazard);
        if (matByName.mat_tunnel_metal) matByName.mat_tunnel_metal.color.set(p.metal);
        if (matByName.mat_tunnel_dark_metal) matByName.mat_tunnel_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_tunnel_glow) {
            matByName.mat_tunnel_glow.color.set(g);
            setDayEmissive(matByName.mat_tunnel_glow, g, 0.25);
            setNightEmissive(matByName.mat_tunnel_glow, g, 1.50);
        }
        if (matByName.mat_tunnel_sign_decal) {
            setNightEmissive(matByName.mat_tunnel_sign_decal, g, 0.55);
        }
    });

    const makeArchRingPoints = (rIn, rOut, cy, yBase, segs) => {
        const pts = [];
        const sinOut = clamp((yBase - cy) / rOut, -0.82, 0.20, -0.30);
        const sinIn = clamp((yBase - cy) / rIn, -0.82, 0.20, -0.34);
        const aOut = Math.asin(sinOut);
        const aIn = Math.asin(sinIn);
        for (let i = 0; i <= segs; i++) {
            const a = aOut + (i / segs) * (Math.PI - 2 * aOut);
            pts.push([Math.cos(a) * rOut, cy + Math.sin(a) * rOut]);
        }
        for (let i = 0; i <= segs; i++) {
            const a = (Math.PI - aIn) - (i / segs) * (Math.PI - 2 * aIn);
            pts.push([Math.cos(a) * rIn, cy + Math.sin(a) * rIn]);
        }
        return pts;
    };

    // 1. Primary Foundation Roadbed (Full 6.000m flush seam)
    const roadDeck = markNamedPart(makeMesh(
        'tunnel_road_deck',
        makeRoundedBox(L.baseW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // 2. Primary Cylindrical Bore Shell (Watertight arch ring extruded flush to 6.000m)
    const shellPts = makeArchRingPoints(L.rInner, L.rOuter, L.archCenterY, L.deckH - 0.016, 18);
    const barrelGeo = makeBeveledExtrude(shellPts, L.snap, 0, { axis: 'z', bevelDepth: 0, creaseDeg: 36 });
    const barrelMesh = markNamedPart(makeMesh('tunnel_cylindrical_barrel', barrelGeo, matShell));
    animGroup.add(barrelMesh);

    // 3. Raised Walkways, Exterior Haunches, Road Edge Lines & Storm Drains
    const drainGeo = makeRecessedPanel(0.32, 0.048, 0.48, 0.036, 0.032, 0.005, { upAxis: '+y' });
    const catEyeGeo = makeRoundedBox(0.075, 0.022, 0.075, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const walkX = sgn * (L.roadW * 0.5 + L.walkW * 0.5);
        const walkH = L.curbH + 0.016;
        const walkMesh = markNamedPart(makeMesh(
            `tunnel_walkway_${tag}`,
            makeRoundedBox(L.walkW, walkH, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matWalk
        ));
        walkMesh.position.set(walkX, L.deckH + L.curbH * 0.5 - 0.008, 0);
        animGroup.add(walkMesh);

        const haunchX = sgn * (L.baseW * 0.5 - L.haunchW * 0.5 - 0.02);
        const haunchMesh = markNamedPart(makeMesh(
            `tunnel_haunch_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.haunchW, L.haunchH, L.snap, 0.024, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
            matRib
        ));
        haunchMesh.position.set(haunchX, L.deckH + L.haunchH * 0.5 - 0.016, 0);
        animGroup.add(haunchMesh);

        const edgeLine = makeMesh(
            `tunnel_edge_line_${tag}`,
            makeRoundedBox(0.09, 0.016, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matStripe
        );
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.16), L.deckH + 0.008, 0);
        animGroup.add(edgeLine);

        const drain = markNamedPart(makeMesh(`tunnel_storm_drain_${tag}`, drainGeo, matDarkMetal));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.22), L.deckH - 0.016, sgn * 1.45);
        animGroup.add(drain);

        for (const rz of [-1.85, 0, 1.85]) {
            const stud = makeMesh(`tunnel_cateye_${tag}_${rz}`, catEyeGeo, matGlow, false);
            stud.position.set(sgn * (L.roadW * 0.5 - 0.05), L.deckH + 0.011, rz);
            animGroup.add(stud);
        }
    }
    drainGeo.dispose();
    catEyeGeo.dispose();

    // 4. Raised Solid Center Road Dashes (Zero polygonOffset)
    const dashCount = 3;
    const dashLen = (L.snap / dashCount) * 0.50;
    const dashGeo = makeRoundedBox(0.13, 0.016, dashLen, 0.004, 1, 2.5);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`tunnel_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(0, L.deckH + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // 5. Interior & Exterior Structural Tunnel Ribs + Chunky Flange Bolts (ribCount knob)
    const extRibPts = makeArchRingPoints(L.rOuter - 0.04, L.rRibOut, L.archCenterY, L.deckH + L.haunchH - 0.06, 16);
    const extRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(extRibPts, 0.24, 0.022, { axis: 'z', bevelDepth: 0.016, bevelSegments: 2, creaseDeg: 38 }));
    const intRibPts = makeArchRingPoints(L.rRibIn, L.rInner + 0.05, L.archCenterY, L.deckH + L.curbH - 0.02, 16);
    const intRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(intRibPts, 0.18, 0.016, { axis: 'z', bevelDepth: 0.012, bevelSegments: 2, creaseDeg: 38 }));
    const boltGeo = makeRoundedBox(0.065, 0.065, 0.05, 0.012, 1, 2.4);

    for (let i = 0; i < ribCount; i++) {
        const rz = -L.snap * 0.5 + (i + 0.5) * (L.snap / ribCount);
        const extRib = markNamedPart(makeMesh(`tunnel_ext_rib_${i + 1}`, extRibGeo, matRib));
        extRib.position.set(0, 0, rz);
        animGroup.add(extRib);

        const intRib = markNamedPart(makeMesh(`tunnel_int_rib_${i + 1}`, intRibGeo, matDarkMetal));
        intRib.position.set(0, 0, rz);
        animGroup.add(intRib);

        for (const deg of [25, 65, 115, 155]) {
            const rad = (deg * Math.PI) / 180;
            const bx = Math.cos(rad) * (L.rRibOut + 0.012);
            const by = L.archCenterY + Math.sin(rad) * (L.rRibOut + 0.012);
            const bolt = makeMesh(`tunnel_rib_bolt_${i + 1}_${deg}`, boltGeo, matMetal);
            bolt.position.set(bx, by, rz);
            bolt.rotation.z = rad - Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    extRibGeo.dispose();
    intRibGeo.dispose();
    boltGeo.dispose();

    // 6. Top Exterior Crown Spine, Asymmetric Ventilation Louver & Telemetry Box (Top-Down + Back-3/4 Detail)
    const crownSpine = markNamedPart(makeMesh(
        'tunnel_crown_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.16, L.snap, 0.02, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
        matRib
    ));
    crownSpine.position.set(0, L.crownTopY + 0.04, 0);
    animGroup.add(crownSpine);

    const ventPlinth = markNamedPart(makeMesh(
        'tunnel_crown_vent_plinth',
        makeRecessedPanel(0.92, 0.22, 1.18, 0.09, 0.11, 0.014, { upAxis: '+y' }),
        matDarkMetal
    ));
    ventPlinth.position.set(0.26, L.crownTopY + 0.16, -1.05);
    animGroup.add(ventPlinth);

    const louverGeo = makeRoundedBox(0.70, 0.028, 0.08, 0.005, 1, 2.4);
    for (let li = 0; li < 5; li++) {
        const louver = makeMesh(`tunnel_vent_louver_${li + 1}`, louverGeo, matMetal);
        louver.position.set(0.26, L.crownTopY + 0.21, -1.42 + li * 0.185);
        louver.rotation.x = 0.36;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const telemetryBox = markNamedPart(makeMesh(
        'tunnel_telemetry_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.34, 0.52, 0.022, 1, L.smooth)),
        matMetal
    ));
    telemetryBox.position.set(-0.48, L.crownTopY + 0.14, 1.38);
    telemetryBox.rotation.z = 0.16;
    animGroup.add(telemetryBox);

    const beaconCap = makeMesh('tunnel_crown_beacon', makeRoundedBox(0.14, 0.10, 0.14, 0.025, 1, 2.5), matGlow, false);
    beaconCap.position.set(-0.51, L.crownTopY + 0.34, 1.38);
    beaconCap.rotation.z = 0.16;
    animGroup.add(beaconCap);

    // 7. Interior Shoulder LED Light Strips (Localized emissive <= 10%)
    const lightHousingGeo = makeRoundedBox(0.16, 0.09, 1.42, 0.014, 1, 2.5);
    const lightLensGeo = makeRoundedBox(0.10, 0.036, 1.32, 0.008, 1, 2.5);
    const lightAng = 0.62;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * Math.sin(lightAng) * (L.rInner - 0.06);
        const ly = L.archCenterY + Math.cos(lightAng) * (L.rInner - 0.06);
        for (const lz of [-1.55, 1.55]) {
            const hMesh = makeMesh(`tunnel_light_housing_${tag}_${lz}`, lightHousingGeo, matDarkMetal);
            hMesh.position.set(lx, ly, lz);
            hMesh.rotation.z = -sgn * lightAng;
            animGroup.add(hMesh);

            const lens = makeMesh(`tunnel_light_lens_${tag}_${lz}`, lightLensGeo, matGlow, false);
            lens.position.set(
                sgn * Math.sin(lightAng) * (L.rInner - 0.115),
                L.archCenterY + Math.cos(lightAng) * (L.rInner - 0.115),
                lz
            );
            lens.rotation.z = -sgn * lightAng;
            animGroup.add(lens);
        }
    }
    lightHousingGeo.dispose();
    lightLensGeo.dispose();

    // 8. Front & Rear Keystone Clearance Plaques with 512px Decals
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.16, 0.42, 0.09, 0.016, 1, L.smooth));
    for (const zSgn of [-1, 1]) {
        const faceTag = zSgn > 0 ? 'front' : 'rear';
        const plaque = markNamedPart(makeMesh(`tunnel_clearance_plaque_${faceTag}`, plaqueGeo, matDarkMetal));
        plaque.position.set(0, L.archCenterY + L.rInner + 0.18, zSgn * (L.snap * 0.5 - 0.055));
        animGroup.add(plaque);
        mountSurfaceDecal(
            `tunnel_clearance_decal_${faceTag}`,
            plaque,
            clearanceDecalMat,
            [1.04, 0.34],
            { face: zSgn > 0 ? '+z' : '-z', surfaceOffset: 0.005, conformToSurface: 'auto' }
        );
    }
    plaqueGeo.dispose();

    // 9. Optional Safety Infrastructure (hasSafetyRig knob: Crash Guardrails, Jet-Fan Rig, SOS Alcove)
    if (hasSafetyRig) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.54, 0.075, 0.010, 1, 2.5));
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.15, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const stripeGeo = makeRoundedBox(0.068, 0.08, 0.24, 0.006, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gx = sgn * (L.roadW * 0.5 + 0.14);
            const walkTopY = L.deckH + L.curbH;
            for (const pz of [-2.0, 0, 2.0]) {
                const post = makeMesh(`tunnel_guard_post_${tag}_${pz}`, postGeo, matMetal);
                post.position.set(gx, walkTopY + 0.25, pz);
                animGroup.add(post);
            }
            const rail = markNamedPart(makeMesh(`tunnel_guard_beam_${tag}`, railGeo, matMetal));
            rail.position.set(gx - sgn * 0.035, walkTopY + 0.42, 0);
            animGroup.add(rail);

            for (const hz of [-1.2, 1.2]) {
                const hBand = makeMesh(`tunnel_guard_hazard_${tag}_${hz}`, stripeGeo, matHazard);
                hBand.position.set(gx - sgn * 0.038, walkTopY + 0.42, hz);
                animGroup.add(hBand);
            }
        }
        postGeo.dispose();
        railGeo.dispose();
        stripeGeo.dispose();

        // Twin Overhead Jet-Fan Ventilation Assembly suspended from inner crown
        const rFan = 0.23;
        const fanProfile = [
            [0, -0.58], [rFan * 0.88, -0.58], [rFan, -0.46], [rFan, 0.46], [rFan * 0.88, 0.58], [0, 0.58]
        ];
        const fanBodyGeo = makeLatheProfile(fanProfile, 14);
        const fanRingGeo = makeLatheProfile([
            [0, -0.06], [rFan + 0.032, -0.06], [rFan + 0.032, 0.06], [0, 0.06]
        ], 14);

        const fanY = L.archCenterY + L.rInner - 0.38;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const fx = sgn * 0.44;
            const fanMesh = markNamedPart(makeMesh(`tunnel_jetfan_${tag}`, fanBodyGeo, matMetal));
            fanMesh.position.set(fx, fanY, 0.15);
            fanMesh.rotation.x = Math.PI * 0.5;
            animGroup.add(fanMesh);

            for (const fz of [-0.26, 0.56]) {
                const fRing = makeMesh(`tunnel_jetfan_ring_${tag}_${fz}`, fanRingGeo, matHazard);
                fRing.position.set(fx, fanY, fz);
                fRing.rotation.x = Math.PI * 0.5;
                animGroup.add(fRing);
            }

            const roofY = L.archCenterY + Math.sqrt(Math.max(0.2, L.rInner * L.rInner - fx * fx));
            makeStrutBetween(
                `tunnel_jetfan_hanger_${tag}_f`,
                [fx, fanY + rFan - 0.03, -0.22],
                [fx, roofY + 0.04, -0.22],
                0.026, matDarkMetal, { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `tunnel_jetfan_hanger_${tag}_b`,
                [fx, fanY + rFan - 0.03, 0.52],
                [fx, roofY + 0.04, 0.52],
                0.026, matDarkMetal, { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
        }
        fanBodyGeo.dispose();
        fanRingGeo.dispose();

        // Recessed Emergency SOS Call-Box mounted on Left Walkway Wall
        const sosY = L.deckH + L.curbH + 0.72;
        const sosWallX = Math.sqrt(Math.max(0.5, L.rInner * L.rInner - Math.pow(sosY - L.archCenterY, 2))) - 0.08;
        const sosCabinet = markNamedPart(makeMesh(
            'tunnel_sos_cabinet',
            makeRecessedPanel(0.18, 0.66, 0.50, 0.045, 0.075, 0.010, { upAxis: '-x' }),
            matHazard
        ));
        sosCabinet.position.set(sosWallX, sosY, -0.65);
        animGroup.add(sosCabinet);

        mountSurfaceDecal(
            'tunnel_sos_sign_decal',
            sosCabinet,
            sosDecalMat,
            [0.34, 0.34],
            { face: '-x', insideRecess: true, recessDepth: 0.075, surfaceOffset: 0.005, conformToSurface: 'auto' }
        );
    }

    // 10. Modular Snap Ports & Drive-Through Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.12, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_tunnel_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0], halfExtents: [L.baseW * 0.5, L.deckH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_tunnel_wall_l', type: 'box', parentNode: animGroup,
        center: [L.rInner + 0.18, L.archCenterY + 0.55, 0], halfExtents: [0.32, 1.35, L.snap * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tunnel_wall_r', type: 'box', parentNode: animGroup,
        center: [-(L.rInner + 0.18), L.archCenterY + 0.55, 0], halfExtents: [0.32, 1.35, L.snap * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tunnel_crown', type: 'box', parentNode: animGroup,
        center: [0, L.crownTopY - 0.18, 0], halfExtents: [2.15, 0.28, L.snap * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}