// Asset: inflatable_airlock_tunnel | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Pressurized ribbed Vectran bellows corridor with rigid docking bulkheads,
// articulated front airlock hatch, leveling jack skids, and asymmetric O2 umbilical + telemetry console.

export const meta = {
    id: 'inflatable_airlock_tunnel',
    name: 'Inflatable Airlock Tunnel',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['airlock_tunnel', 'openable_hatch', 'pressurized_corridor', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['scifi', 'space', 'airlock', 'tunnel', 'inflatable', 'habitat', 'rts', 'base', 'outpost', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_ochre', 'orbital_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tunnelLength: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.0, step: 0.4 },
        hasUmbilicalAndConsole: { type: 'boolean', group: 'structure', default: true },
        hatchOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar Outpost Airlock', values: { colorway: 'lunar_white', accentColor: '', tunnelLength: 4.2, hasUmbilicalAndConsole: true, hatchOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Bare Transfer', values: { colorway: 'lunar_white', accentColor: '', tunnelLength: 3.4, hasUmbilicalAndConsole: false, hatchOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Long Mars Open Hatch', values: { colorway: 'mars_ochre', accentColor: '', tunnelLength: 5.0, hasUmbilicalAndConsole: true, hatchOpen: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Orbital Night Beacon', values: { colorway: 'orbital_cobalt', accentColor: '#00E5FF', tunnelLength: 4.6, hasUmbilicalAndConsole: true, hatchOpen: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Compact Mars Conduit', values: { colorway: 'mars_ochre', accentColor: '#FF9E2C', tunnelLength: 3.8, hasUmbilicalAndConsole: false, hatchOpen: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_habitat_dome', 'pressurized_cargo_pod', 'solar_array_pylon', 'comms_relay_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_ochre', 'orbital_cobalt'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tunnelLength = clamp(options.tunnelLength, 3.4, 5.0, 4.2);
    const hasUmbilicalAndConsole = options.hasUmbilicalAndConsole !== undefined ? Boolean(options.hasUmbilicalAndConsole) : true;
    const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tunnelLength, hasUmbilicalAndConsole, hatchOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lunar_white: { fabric: '#E9E6DD', bulkhead: '#CBD2DA', trim: '#3D444E', metal: '#B4C0CC', hazard: '#E8882C', plinth: '#6F7782', glow: '#00E5FF' },
        mars_ochre: { fabric: '#DFC7A8', bulkhead: '#B97852', trim: '#3E3834', metal: '#A8B2BC', hazard: '#F0A22E', plinth: '#7C5A46', glow: '#FF9E2C' },
        orbital_cobalt: { fabric: '#DCE4EE', bulkhead: '#365884', trim: '#2A3340', metal: '#B8C6D6', hazard: '#F2B138', plinth: '#536070', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const ribCount = Math.max(4, Math.min(7, Math.round(tunnelLength / 0.72)));
    const L = strictLayout({
        S,
        plinthW: 3.36 * S,
        plinthH: 0.16 * S,
        plinthD: (tunnelLength + 1.24) * S,
        tunnelLen: tunnelLength * S,
        halfTunnel: tunnelLength * 0.5 * S,
        tunnelRx: 1.06 * S,
        tunnelRy: 1.02 * S,
        tunnelCenterY: (0.16 + 1.08) * S,
        bulkheadW: 2.38 * S,
        bulkheadH: 2.32 * S,
        bulkheadD: 0.34 * S,
        hatchW: 1.06 * S,
        hatchH: 1.56 * S,
        sillY: (0.16 + 0.36) * S,
        frontFaceZ: (tunnelLength * 0.5 + 0.17) * S,
        rearFaceZ: -(tunnelLength * 0.5 + 0.17) * S,
        ribCount,
        rPort: 0.20 * S,
        rTank: 0.21 * S,
        rHose: 0.044 * S,
        rWheel: 0.17 * S
    });

    const matFabric = makeMat('mat_airlock_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBulkhead = makeMat('mat_airlock_bulkhead', 'primary_surface', {
        color: pal.bulkhead, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_airlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.06, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_airlock_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_airlock_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matPlinth = makeMat('mat_airlock_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matBeacon = makeMat('mat_airlock_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airlock_fabric) matByName.mat_airlock_fabric.color.set(p.fabric);
        if (matByName.mat_airlock_bulkhead) matByName.mat_airlock_bulkhead.color.set(p.bulkhead);
        if (matByName.mat_airlock_trim) matByName.mat_airlock_trim.color.set(p.trim);
        if (matByName.mat_airlock_hazard) matByName.mat_airlock_hazard.color.set(p.hazard);
        if (matByName.mat_airlock_plinth) matByName.mat_airlock_plinth.color.set(p.plinth);
        if (matByName.mat_airlock_beacon) {
            matByName.mat_airlock_beacon.color.set(g);
            setDayEmissive(matByName.mat_airlock_beacon, g, 0.35);
            setNightEmissive(matByName.mat_airlock_beacon, g, 1.55);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    // 1. Grounded Outpost Plinth & Steel Support Skids
    const plinth = markNamedPart(makeMesh('airlock_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, smoothVal), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.12 * S, L.tunnelLen + 0.44 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const skid = markNamedPart(makeMesh(`support_skid_${sgn > 0 ? 'l' : 'r'}`, skidGeo, matTrim));
        skid.position.set(sgn * 0.96 * S, L.plinthH + 0.05 * S, 0);
        animGroup.add(skid);
    }
    skidGeo.dispose();

    const crossTieGeo = makeRoundedBox(2.04 * S, 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const tz = -L.halfTunnel * 0.72 + i * (L.halfTunnel * 0.72);
        const tie = makeMesh(`skid_crosstie_${i + 1}`, crossTieGeo, matMetal);
        tie.position.set(0, L.plinthH + 0.06 * S, tz);
        animGroup.add(tie);
    }
    crossTieGeo.dispose();

    // 2. Pressurized Inflatable Ribbed Bellows Tunnel (Lofted Stadium-Arch Cross-Section)
    const archProfile = [];
    const profSegs = 20;
    for (let k = 0; k < profSegs; k++) {
        const ang = (k / profSegs) * Math.PI * 2;
        const cx = Math.cos(ang);
        const sy = Math.sin(ang);
        const flatBot = sy < -0.58 ? -0.58 - (sy + 0.58) * 0.28 : sy;
        const puffX = cx * (1.0 + 0.04 * Math.cos(ang * 2));
        archProfile.push([puffX, flatBot]);
    }

    const loftStations = [];
    const loftPath = [];
    const zSteps = L.ribCount * 4;
    const bellowsStartZ = -L.halfTunnel + 0.08 * S;
    const bellowsEndZ = L.halfTunnel - 0.08 * S;
    for (let i = 0; i <= zSteps; i++) {
        const u = i / zSteps;
        const z = bellowsStartZ + u * (bellowsEndZ - bellowsStartZ);
        const lobePhase = (u * L.ribCount) % 1;
        const bulge = 1.0 + 0.072 * Math.sin(lobePhase * Math.PI);
        loftPath.push([0, L.tunnelCenterY, z]);
        loftStations.push({
            t: u,
            profile: archProfile,
            scaleX: L.tunnelRx * bulge,
            scaleY: L.tunnelRy * bulge
        });
    }
    const bellowsGeo = makeLoftSurface(loftPath, loftStations, {
        tubularSeg: zSteps * 2,
        radialSeg: 24,
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    const bellowsMesh = markNamedPart(makeMesh('inflatable_bellows_body', bellowsGeo, matFabric));
    animGroup.add(bellowsMesh);

    // 3. Tension Restraint Rings & Dorsal Cable Spine
    const ringPts = [];
    for (let k = 0; k <= 24; k++) {
        const ang = (k / 24) * Math.PI * 2;
        const cx = Math.cos(ang);
        const sy = Math.sin(ang);
        const flatBot = sy < -0.58 ? -0.58 - (sy + 0.58) * 0.28 : sy;
        ringPts.push([cx * (L.tunnelRx + 0.012 * S), L.tunnelCenterY + flatBot * (L.tunnelRy + 0.012 * S), 0]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.042 * S, 28, 8, { profile: 'd_trim', aspect: 1.25, closed: true });
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.12 * S, 0.018 * S, 1, 2.6));
    for (let r = 1; r < L.ribCount; r++) {
        const rz = bellowsStartZ + (r / L.ribCount) * (bellowsEndZ - bellowsStartZ);
        const ring = makeMesh(`tension_ring_${r}`, ringGeo, matTrim);
        ring.position.set(0, 0, rz);
        animGroup.add(ring);

        for (const sgn of [-1, 1]) {
            const bkl = makeMesh(`ring_buckle_${r}_${sgn > 0 ? 'l' : 'r'}`, buckleGeo, matHazard);
            bkl.position.set(sgn * (L.tunnelRx + 0.01 * S), L.tunnelCenterY + 0.08 * S, rz);
            animGroup.add(bkl);
        }
    }
    ringGeo.dispose();
    buckleGeo.dispose();

    const topSpine = markNamedPart(makeMesh('tunnel_top_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.10 * S, L.tunnelLen + 0.06 * S, 0.025 * S, 2, 2.5)), matMetal));
    topSpine.position.set(0, L.tunnelCenterY + L.tunnelRy + 0.04 * S, 0);
    animGroup.add(topSpine);

    // 4. Front (+Z) Rigid Docking Bulkhead, Recessed Vestibule & Entry Ramp
    const octPts = [
        [-0.78 * S, -1.04 * S], [0.78 * S, -1.04 * S],
        [1.18 * S, -0.62 * S], [1.18 * S, 0.66 * S],
        [0.74 * S, 1.12 * S], [-0.74 * S, 1.12 * S],
        [-1.18 * S, 0.66 * S], [-1.18 * S, -0.62 * S]
    ];
    const bulkheadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.bulkheadD, 0.032 * S, {
        axis: 'z', cornerRadius: 0.06 * S, bevelSegments: 2
    }));
    const frontBulkhead = markNamedPart(makeMesh('front_bulkhead_frame', bulkheadGeo, matBulkhead));
    frontBulkhead.position.set(0, L.tunnelCenterY, L.halfTunnel);
    animGroup.add(frontBulkhead);

    const rearBulkhead = markNamedPart(makeMesh('rear_bulkhead_frame', bulkheadGeo, matBulkhead));
    rearBulkhead.position.set(0, L.tunnelCenterY, -L.halfTunnel);
    animGroup.add(rearBulkhead);
    bulkheadGeo.dispose();

    const vestibule = markNamedPart(makeMesh('airlock_front_vestibule', makeRecessedPanel(L.hatchW + 0.24 * S, L.hatchH + 0.22 * S, 0.34 * S, 0.12 * S, 0.26 * S, 0.022 * S), matTrim));
    vestibule.position.set(0, L.sillY + L.hatchH * 0.5, L.frontFaceZ - 0.06 * S);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const floorGrate = makeMesh('vestibule_floor_grate', makeRoundedBox(L.hatchW - 0.06 * S, 0.05 * S, 0.24 * S, 0.01 * S, 1, 2.6), matMetal);
    floorGrate.position.set(0, L.sillY + 0.015 * S, L.frontFaceZ - 0.08 * S);
    animGroup.add(floorGrate);

    const rampMesh = markNamedPart(makeMesh('airlock_entry_ramp', makeRoundedBox(L.hatchW + 0.22 * S, 0.12 * S, 0.52 * S, 0.02 * S, 2, 2.4), matMetal));
    rampMesh.position.set(0, L.plinthH + 0.14 * S, L.frontFaceZ + 0.28 * S);
    rampMesh.rotation.x = 0.34;
    animGroup.add(rampMesh);

    // 5. Articulated Airlock Pressure Hatch (door_l_pivot -> hatch_open_offset)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hatchW * 0.5 + 0.02 * S, L.sillY, L.frontFaceZ + 0.08 * S], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-108, 0] }, defaultOpenRatio: hatchOpen
    }));
    const hatchOff = makeOffsetGroup(doorPivot, 'hatch_open_offset', { rot: [0, -hatchOpen * 1.55, 0] });

    const leafW = L.hatchW - 0.04 * S;
    const leafH = L.hatchH - 0.04 * S;
    const hatchLeaf = markNamedPart(makeMesh('airlock_hatch_leaf', bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.10 * S, 0.04 * S, 2, 2.4)), matBulkhead));
    hatchLeaf.position.set(leafW * 0.5, leafH * 0.5, 0);
    hatchOff.add(hatchLeaf);

    const hatchSeal = makeMesh('airlock_hatch_gasket', makeRoundedBox(leafW + 0.04 * S, leafH + 0.04 * S, 0.04 * S, 0.03 * S, 1, 2.5), matTrim);
    hatchSeal.position.set(leafW * 0.5, leafH * 0.5, -0.04 * S);
    hatchOff.add(hatchSeal);

    const portRimGeo = makeLatheProfile([
        [0.14 * S, -0.025 * S], [L.rPort + 0.04 * S, -0.025 * S],
        [L.rPort + 0.04 * S, 0.038 * S], [L.rPort - 0.01 * S, 0.045 * S],
        [L.rPort - 0.02 * S, 0.01 * S], [0.14 * S, 0.01 * S]
    ], 18);
    const portRim = markNamedPart(makeMesh('hatch_porthole_rim', portRimGeo, matMetal));
    portRim.position.set(leafW * 0.5, leafH * 0.68, 0.045 * S);
    portRim.rotation.x = Math.PI * 0.5;
    hatchOff.add(portRim);
    portRimGeo.dispose();

    const portGlassGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rPort - 0.01 * S, -0.015 * S],
        [L.rPort - 0.01 * S, 0.015 * S], [0, 0.024 * S]
    ], 16);
    const portGlass = makeMesh('hatch_porthole_glass', portGlassGeo, matGlass, false);
    portGlass.position.set(leafW * 0.5, leafH * 0.68, 0.055 * S);
    portGlass.rotation.x = Math.PI * 0.5;
    hatchOff.add(portGlass);
    portGlassGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, 16);
    const wheelRim = markNamedPart(makeMesh('hatch_dogging_wheel', wheelRimGeo, matHazard));
    wheelRim.position.set(leafW * 0.5, leafH * 0.34, 0.088 * S);
    hatchOff.add(wheelRim);
    wheelRimGeo.dispose();

    const wheelHub = makeMesh('hatch_wheel_hub', makeRoundedBox(0.08 * S, 0.08 * S, 0.09 * S, 0.02 * S, 1, 2.5), matMetal);
    wheelHub.position.set(leafW * 0.5, leafH * 0.34, 0.062 * S);
    hatchOff.add(wheelHub);

    for (let sp = 0; sp < 3; sp++) {
        const ang = (sp / 3) * Math.PI * 2;
        makeStrutBetween(`hatch_wheel_spoke_${sp + 1}`,
            [leafW * 0.5, leafH * 0.34, 0.088 * S],
            [leafW * 0.5 + Math.cos(ang) * L.rWheel, leafH * 0.34 + Math.sin(ang) * L.rWheel, 0.088 * S],
            0.014 * S, matMetal, { parent: hatchOff, embed: 0.01 * S }
        );
    }

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.16 * S, 0.12 * S, 0.02 * S, 1, 2.6));
    for (const [hi, hy] of [[1, leafH * 0.24], [2, leafH * 0.76]]) {
        const hn = makeMesh(`hatch_hinge_knuckle_${hi}`, hingeGeo, matMetal);
        hn.position.set(0.01 * S, hy, 0.01 * S);
        hatchOff.add(hn);
    }
    hingeGeo.dispose();

    // 6. Front Handrails, Overhead Beacon & Stencil Plaque
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.hatchW * 0.5 + 0.28 * S);
        makeStrutBetween(`front_handrail_${tag}`, [hx, L.sillY + 0.24 * S, L.frontFaceZ + 0.14 * S], [hx, L.sillY + 1.18 * S, L.frontFaceZ + 0.14 * S], 0.022 * S, matHazard, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`front_handrail_top_${tag}`, [hx, L.sillY + 1.18 * S, L.frontFaceZ - 0.02 * S], [hx, L.sillY + 1.18 * S, L.frontFaceZ + 0.14 * S], 0.020 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`front_handrail_bot_${tag}`, [hx, L.sillY + 0.24 * S, L.frontFaceZ - 0.02 * S], [hx, L.sillY + 0.24 * S, L.frontFaceZ + 0.14 * S], 0.020 * S, matMetal, { parent: animGroup, embed: 0.015 * S });
    }

    const headerPlaque = makeMesh('front_header_plaque', makeRoundedBox(0.96 * S, 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.6), matTrim);
    headerPlaque.position.set(0, L.sillY + L.hatchH + 0.24 * S, L.frontFaceZ + 0.02 * S);
    animGroup.add(headerPlaque);

    const headerDecalMat = makeCanvasDecal('mat_airlock_header_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 18, 0);
            ctx2d.lineTo(sx + 18 - h * 0.28, h * 0.22);
            ctx2d.lineTo(sx - h * 0.28, h * 0.22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AIRLOCK 04 // PRESSURIZED', w * 0.5, h * 0.64, w * 0.90);
    }, { width: 512, height: 128, roughness: 0.40, metalness: 0.12 });
    mountSurfaceDecal('airlock_header_stencil', headerPlaque, headerDecalMat, [0.88 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBaseGeo = makeRoundedBox(0.28 * S, 0.10 * S, 0.18 * S, 0.02 * S, 1, 2.6);
    const beaconLensGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.062 * S, 0.075 * S], [0.042 * S, 0.115 * S], [0, 0.125 * S]], 14);
    for (const [tag, bz] of [['front', L.halfTunnel], ['rear', -L.halfTunnel]]) {
        const bBase = makeMesh(`beacon_housing_${tag}`, beaconBaseGeo, matTrim);
        bBase.position.set(0, L.tunnelCenterY + 1.15 * S, bz);
        const bLens = markNamedPart(makeMesh(`beacon_lens_${tag}`, beaconLensGeo, matBeacon, false));
        bLens.position.set(0, L.tunnelCenterY + 1.20 * S, bz);
        animGroup.add(bBase, bLens);
    }
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    // 7. Rear (-Z) Docking Port & Guide Petals (Back 3/4 Polish)
    const rearPort = markNamedPart(makeMesh('rear_docking_port', makeRecessedPanel(1.38 * S, 1.38 * S, 0.28 * S, 0.14 * S, 0.20 * S, 0.022 * S, { upAxis: '-z' }), matTrim));
    rearPort.position.set(0, L.tunnelCenterY, L.rearFaceZ - 0.02 * S);
    animGroup.add(rearPort);

    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.24 * S, 0.02 * S, 1, 2.5));
    for (let p = 0; p < 4; p++) {
        const ang = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
        const pet = makeMesh(`rear_guide_petal_${p + 1}`, petalGeo, matHazard);
        pet.position.set(Math.cos(ang) * 0.86 * S, L.tunnelCenterY + Math.sin(ang) * 0.86 * S, L.rearFaceZ - 0.14 * S);
        pet.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(pet);
    }
    petalGeo.dispose();

    // 8. Four Corner Leveling Jack Struts & Footpads
    const padGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.32 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * 1.34 * S;
            const pz = sz * (L.halfTunnel + 0.04 * S);
            const pad = makeMesh(`jack_footpad_${tag}`, padGeo, matTrim);
            pad.position.set(px, L.plinthH + 0.035 * S, pz);
            animGroup.add(pad);
            makeStrutBetween(`leveling_jack_${tag}`,
                [sx * 1.06 * S, L.tunnelCenterY - 0.42 * S, sz * L.halfTunnel],
                [px, L.plinthH + 0.05 * S, pz],
                [0.052 * S, 0.042 * S], matMetal, { parent: animGroup, embed: 0.025 * S }
            );
        }
    }
    padGeo.dispose();

    // 9. Hero Asymmetric Life-Support Umbilical Tanks (-X), Telemetry Console (+X) & Comms Mast
    if (hasUmbilicalAndConsole) {
        // Right Flank (-X): Twin O2/N2 Pressurization Cryo-Tanks + Umbilical Hoses
        const tankCradle = markNamedPart(makeMesh('umbilical_tank_cradle', makeRoundedBox(0.54 * S, 0.14 * S, 1.18 * S, 0.03 * S, 2, 2.5), matTrim));
        tankCradle.position.set(-1.32 * S, L.plinthH + 0.07 * S, -0.10 * S);
        animGroup.add(tankCradle);

        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.06 * S],
            [L.rTank, 0.92 * S], [L.rTank * 0.72, 1.04 * S],
            [0.06 * S, 1.08 * S], [0.06 * S, 1.18 * S], [0, 1.18 * S]
        ], 16);
        for (const [ti, tz] of [[1, -0.36 * S], [2, 0.16 * S]]) {
            const tank = markNamedPart(makeMesh(`pressurization_tank_${ti}`, tankGeo, matBulkhead));
            tank.position.set(-1.32 * S, L.plinthH + 0.12 * S, tz);
            animGroup.add(tank);

            const collar = makeMesh(`tank_collar_${ti}`, makeRoundedBox(L.rTank * 2.1, 0.09 * S, L.rTank * 2.1, 0.03 * S, 1, 2.5), matHazard);
            collar.position.set(-1.32 * S, L.plinthH + 0.66 * S, tz);
            animGroup.add(collar);

            const hosePts = [
                [-1.32 * S, L.plinthH + 1.24 * S, tz],
                [-1.32 * S, L.plinthH + 1.48 * S, tz],
                [-1.14 * S, L.plinthH + 1.38 * S, tz],
                [-0.96 * S, L.tunnelCenterY + 0.05 * S, tz]
            ];
            const hose = makeMesh(`umbilical_hose_${ti}`, makeTaperedTube(hosePts, L.rHose, 16, 8), matTrim);
            animGroup.add(hose);
        }
        tankGeo.dispose();

        // Left Flank (+X): Airlock Telemetry Console Kiosk + 512px Screen Decal
        const consoleBase = markNamedPart(makeMesh('airlock_console_pedestal', makeRoundedBox(0.36 * S, 0.92 * S, 0.34 * S, 0.03 * S, 2, 2.5), matTrim));
        consoleBase.position.set(1.30 * S, L.plinthH + 0.46 * S, L.halfTunnel - 0.44 * S);
        animGroup.add(consoleBase);

        const consoleHead = markNamedPart(makeMesh('airlock_console_head', makeRecessedPanel(0.46 * S, 0.42 * S, 0.24 * S, 0.05 * S, 0.06 * S, 0.018 * S), matBulkhead));
        consoleHead.position.set(1.30 * S, L.plinthH + 1.06 * S, L.halfTunnel - 0.42 * S);
        consoleHead.rotation.x = -0.28;
        animGroup.add(consoleHead);

        const consoleScreenMat = makeCanvasDecal('mat_airlock_console_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B1622';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('PRESSURE: 101.3 kPa', 44, 108, w - 88);
            ctx2d.fillStyle = '#56E39F';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.fillText('SEAL: NOMINAL', 44, 182, w - 88);
            ctx2d.fillStyle = '#1C364A';
            ctx2d.fillRect(44, 240, w - 88, 52);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(48, 244, (w - 96) * 0.86, 44);
            ctx2d.fillStyle = '#DCE8F5';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('O2 MIX 21% // CYCLE READY', 44, 376, w - 88);
        }, {
            width: 512, height: 448, transparent: false, roughness: 0.16, metalness: 0.08,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('console_telemetry_screen', consoleHead, consoleScreenMat, [0.34 * S, 0.30 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.055 * S, surfaceOffset: 0.004 * S, parent: consoleHead
        });

        makeStrutBetween('console_conduit_cable',
            [1.14 * S, L.plinthH + 0.42 * S, L.halfTunnel - 0.44 * S],
            [0.98 * S, L.plinthH + 0.42 * S, L.halfTunnel - 0.44 * S],
            0.035 * S, matMetal, { parent: animGroup, embed: 0.025 * S }
        );

        // Front-Left Shoulder Asymmetric Comms Mast
        const mastBaseX = 0.84 * S;
        const mastBaseY = L.tunnelCenterY + 0.96 * S;
        makeStrutBetween('comms_antenna_mast',
            [mastBaseX, mastBaseY, L.halfTunnel],
            [mastBaseX + 0.06 * S, mastBaseY + 0.94 * S, L.halfTunnel],
            [0.034 * S, 0.018 * S], matMetal, { parent: animGroup, embed: 0.04 * S }
        );
        const dishGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.02 * S], [0.22 * S, 0.10 * S],
            [0.24 * S, 0.12 * S], [0.20 * S, 0.12 * S], [0, 0.03 * S]
        ], 16);
        const dish = markNamedPart(makeMesh('comms_dish_cap', dishGeo, matBulkhead));
        dish.position.set(mastBaseX + 0.04 * S, mastBaseY + 0.66 * S, L.halfTunnel + 0.06 * S);
        dish.rotation.x = 1.05;
        animGroup.add(dish);
        dishGeo.dispose();

        const mastTip = makeMesh('comms_mast_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matBeacon, false);
        mastTip.position.set(mastBaseX + 0.06 * S, mastBaseY + 0.96 * S, L.halfTunnel);
        animGroup.add(mastTip);
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.frontFaceZ + 0.50 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.tunnelCenterY + L.tunnelRy + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('exit_port', animGroup, [0, L.tunnelCenterY, L.rearFaceZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider([bellowsMesh, frontBulkhead, rearBulkhead], { name: 'col_tunnel_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}