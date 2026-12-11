// Asset: octagonal_strut_cube | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2m grid-locked octagonal space-frame truss cube with cast corner nodes, clamped octagonal struts, configurable cross-bracing, and suspended telemetry core.

export const meta = {
    id: 'octagonal_strut_cube',
    name: 'Octagonal Strut Cube',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_truss', 'stackable_frame'],
    sceneTags: ['modular', 'truss', 'octagonal', 'strut', 'industrial', 'aerospace', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aerospace_titanium', options: ['aerospace_titanium', 'hazard_industrial', 'orbital_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strutThickness: { type: 'number', group: 'proportion', default: 0.11, min: 0.08, max: 0.14, step: 0.015 },
        cubeHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        bracePattern: { type: 'select', group: 'structure', default: 'x_brace', options: ['open_frame', 'single_diag', 'x_brace'] },
        hasCoreNode: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Aerospace X-Truss Cube',
            values: { colorway: 'aerospace_titanium', accentColor: '', strutThickness: 0.11, cubeHeight: 2.0, bracePattern: 'x_brace', hasCoreNode: true, nightMode: false }
        },
        compact_min: {
            label: 'Lightweight Open Frame',
            values: { colorway: 'aerospace_titanium', accentColor: '', strutThickness: 0.08, cubeHeight: 1.6, bracePattern: 'open_frame', hasCoreNode: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Industrial Tower Cube',
            values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', strutThickness: 0.14, cubeHeight: 2.4, bracePattern: 'x_brace', hasCoreNode: true, nightMode: false }
        },
        night_or_state: {
            label: 'Orbital Night Beacon',
            values: { colorway: 'orbital_stealth', accentColor: '#00E5FF', strutThickness: 0.11, cubeHeight: 2.0, bracePattern: 'single_diag', hasCoreNode: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Hazard Single-Brace Frame',
            values: { colorway: 'hazard_industrial', accentColor: '#3FB950', strutThickness: 0.125, cubeHeight: 2.0, bracePattern: 'single_diag', hasCoreNode: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_catwalk_deck', 'industrial_cargo_container', 'aerospace_docking_ring', 'orbital_relay_antenna'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aerospace_titanium', 'hazard_industrial', 'orbital_stealth'], 'aerospace_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strutThickness = clamp(options.strutThickness, 0.08, 0.14, 0.11);
    const cubeHeight = clamp(options.cubeHeight, 1.6, 2.4, 2.0);
    const bracePattern = pick(options.bracePattern, ['open_frame', 'single_diag', 'x_brace'], 'x_brace');
    const hasCoreNode = options.hasCoreNode !== undefined ? Boolean(options.hasCoreNode) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, strutThickness, cubeHeight, bracePattern, hasCoreNode, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aerospace_titanium: {
            primary: '#9AA6B4', trim: '#4A5360', steel: '#C2CDD8',
            pad: '#3B424C', glass: '#8FD3F4', glow: '#00E5FF', stripe: '#E5A93B'
        },
        hazard_industrial: {
            primary: '#D49A2A', trim: '#3D434C', steel: '#B4BFC9',
            pad: '#2D323A', glass: '#90D8F8', glow: '#FF9E2C', stripe: '#22262C'
        },
        orbital_stealth: {
            primary: '#4E5866', trim: '#2E343E', steel: '#94A1B0',
            pad: '#252A32', glass: '#7BC8E8', glow: '#00E5FF', stripe: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aerospace_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rStrut = strutThickness;
    const nodeHalf = rStrut * 1.48;
    const L = strictLayout({
        cubeW: 2.0,
        halfW: 1.0,
        cubeH: cubeHeight,
        cubeD: 2.0,
        halfD: 1.0,
        rStrut,
        rDiag: rStrut * 0.66,
        rTie: rStrut * 0.44,
        rCollar: rStrut * 1.24,
        rBolt: Math.max(0.016, rStrut * 0.19),
        nodeHalf,
        nodeSpan: nodeHalf * 2.0,
        cornerX: 1.0 - nodeHalf - 0.004,
        cornerZ: 1.0 - nodeHalf - 0.004,
        botY: nodeHalf,
        topY: cubeHeight - nodeHalf,
        midY: cubeHeight * 0.5,
        matingThick: 0.018,
        rCore: Math.min(0.28, cubeHeight * 0.145)
    });

    const makeOctPoints = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const matPrimary = makeMat('mat_strut_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.46, metalness: 0.24, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.cubeH]
    });
    const matTrim = makeMat('mat_strut_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.72,
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.cubeH]
    });
    const matSteel = makeMat('mat_strut_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.cubeH]
    });
    const matPad = makeMat('mat_strut_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.86, metalness: 0.04,
        microKind: 'rubber', aoYRange: [0, L.cubeH]
    });
    const matGlass = makeMat('mat_core_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_strut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_strut_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = '#262C35';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.stripe;
        for (let sx = 18; sx < 110; sx += 24) {
            ctx.beginPath();
            ctx.moveTo(sx, h - 16);
            ctx.lineTo(sx + 12, h - 16);
            ctx.lineTo(sx + 26, 16);
            ctx.lineTo(sx + 14, 16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 40px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('OCT-TRUSS 2M', 132, 76, w - 154);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('MAX LOAD 12.5T // MOD-8', 132, 126, w - 154);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = '22px monospace';
        ctx.fillText('SN: OP3D-0802-A', 132, 168, w - 154);
    }, { width: 512, height: 192, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aerospace_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_strut_primary) matByName.mat_strut_primary.color.set(p.primary);
        if (matByName.mat_strut_trim) matByName.mat_strut_trim.color.set(p.trim);
        if (matByName.mat_strut_steel) matByName.mat_strut_steel.color.set(p.steel);
        if (matByName.mat_strut_pad) matByName.mat_strut_pad.color.set(p.pad);
        if (matByName.mat_strut_glow) {
            matByName.mat_strut_glow.color.set(g);
            setDayEmissive(matByName.mat_strut_glow, g, 0.32);
            setNightEmissive(matByName.mat_strut_glow, g, 1.55);
        }
    });

    const corners = [
        [-L.cornerX, L.botY, -L.cornerZ],
        [L.cornerX, L.botY, -L.cornerZ],
        [L.cornerX, L.botY, L.cornerZ],
        [-L.cornerX, L.botY, L.cornerZ],
        [-L.cornerX, L.topY, -L.cornerZ],
        [L.cornerX, L.topY, -L.cornerZ],
        [L.cornerX, L.topY, L.cornerZ],
        [-L.cornerX, L.topY, L.cornerZ]
    ];

    const octNodeGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeOctPoints(L.nodeHalf * 1.06), L.nodeSpan, 0.015, {
            axis: 'y', cornerRadius: 0.010, bevelSegments: 2
        })
    );
    const octCapGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeOctPoints(L.nodeHalf * 0.72), 0.022, 0.006, {
            axis: 'y', cornerRadius: 0.006, bevelSegments: 1
        })
    );
    const matingPadGeo = makeRoundedBox(L.matingThick, L.nodeSpan * 0.72, L.nodeSpan * 0.72, 0.008, {
        segments: 1, smoothness: 2.6, flatAxes: ['x']
    });
    const boltGeo = makeBeveledExtrude(makeOctPoints(L.rBolt), 0.022, 0.004, { axis: 'y', bevelSegments: 1 });

    for (let i = 0; i < corners.length; i++) {
        const [cx, cy, cz] = corners[i];
        const isTop = i >= 4;
        const sgnX = cx >= 0 ? 1 : -1;
        const node = markNamedPart(makeMesh(`corner_node_${i + 1}`, octNodeGeo, matTrim));
        node.position.set(cx, cy, cz);
        animGroup.add(node);

        const cap = makeMesh(`corner_cap_${i + 1}`, octCapGeo, matSteel);
        cap.position.set(cx, isTop ? cy + L.nodeHalf - 0.004 : cy - L.nodeHalf + 0.004, cz);
        animGroup.add(cap);

        const footPad = makeMesh(`corner_pad_${i + 1}`, matingPadGeo, matPad);
        footPad.position.set(sgnX * (L.halfW - L.matingThick * 0.5), cy, cz);
        animGroup.add(footPad);

        const bolt = makeMesh(`corner_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(cx, isTop ? cy + L.nodeHalf + 0.004 : cy - L.nodeHalf - 0.004, cz);
        animGroup.add(bolt);
    }
    octNodeGeo.dispose();
    octCapGeo.dispose();
    matingPadGeo.dispose();
    boltGeo.dispose();

    const edgePairs = [
        [0, 1, 'bot_back', 'x'], [1, 2, 'bot_right', 'z'], [2, 3, 'bot_front', 'x'], [3, 0, 'bot_left', 'z'],
        [4, 5, 'top_back', 'x'], [5, 6, 'top_right', 'z'], [6, 7, 'top_front', 'x'], [7, 4, 'top_left', 'z'],
        [0, 4, 'post_bl', 'y'], [1, 5, 'post_br', 'y'], [2, 6, 'post_fr', 'y'], [3, 7, 'post_fl', 'y']
    ];

    const collarGeoY = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rCollar), 0.064, 0.008, { axis: 'y', bevelSegments: 1 }));
    const collarGeoX = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rCollar), 0.064, 0.008, { axis: 'x', bevelSegments: 1 }));
    const collarGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rCollar), 0.064, 0.008, { axis: 'z', bevelSegments: 1 }));

    for (const [idxA, idxB, label, axis] of edgePairs) {
        const pA = corners[idxA];
        const pB = corners[idxB];
        const strut = markNamedPart(makeStrutBetween(`strut_${label}`, pA, pB, L.rStrut, matPrimary, {
            radialSeg: 8, embed: 0.04, parent: animGroup
        }));
        strut.userData.edgeAxis = axis;

        const cGeo = axis === 'x' ? collarGeoX : axis === 'z' ? collarGeoZ : collarGeoY;
        for (const [ci, t] of [[1, 0.16], [2, 0.84]]) {
            const collar = makeMesh(`collar_${label}_${ci}`, cGeo, matSteel);
            collar.position.set(
                pA[0] + (pB[0] - pA[0]) * t,
                pA[1] + (pB[1] - pA[1]) * t,
                pA[2] + (pB[2] - pA[2]) * t
            );
            animGroup.add(collar);
        }
    }
    collarGeoY.dispose();
    collarGeoX.dispose();
    collarGeoZ.dispose();

    const plateW = Math.min(0.68, L.cubeW * 0.34);
    const plateH = L.rStrut * 1.48;
    const plateD = 0.032;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.008, 1, 2.6));
    const frontPlate = markNamedPart(makeMesh('header_plate_front', plateGeo, matTrim));
    frontPlate.position.set(0, L.topY, L.cornerZ + L.rStrut * 0.86);
    animGroup.add(frontPlate);
    mountSurfaceDecal('decal_spec_front', frontPlate, matSpecDecal, [plateW * 0.90, plateH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    const backPlate = markNamedPart(makeMesh('header_plate_back', plateGeo, matTrim));
    backPlate.position.set(0, L.topY, -L.cornerZ - L.rStrut * 0.86);
    animGroup.add(backPlate);
    mountSurfaceDecal('decal_spec_back', backPlate, matSpecDecal, [plateW * 0.90, plateH * 0.84], {
        face: '-z', surfaceOffset: 0.0045
    });
    plateGeo.dispose();

    const relayBox = markNamedPart(makeMesh('telemetry_relay_box', makeRoundedBox(0.14, 0.24, 0.16, 0.014, 1, 2.5), matTrim));
    relayBox.position.set(L.cornerX - L.nodeHalf * 0.45, L.topY - L.nodeHalf - 0.18, L.cornerZ);
    animGroup.add(relayBox);
    const relayLed = makeMesh('telemetry_relay_led', makeRoundedBox(0.036, 0.036, 0.018, 0.006, 1, 2.4), matGlow, false);
    relayLed.position.set(L.cornerX - L.nodeHalf * 0.45, L.topY - L.nodeHalf - 0.12, L.cornerZ + 0.084);
    animGroup.add(relayLed);

    const faces = [
        { name: 'front', a: 3, b: 2, c: 6, d: 7, n: [0, 0, 1], axis: 'z' },
        { name: 'back', a: 1, b: 0, c: 4, d: 5, n: [0, 0, -1], axis: 'z' },
        { name: 'left', a: 0, b: 3, c: 7, d: 4, n: [-1, 0, 0], axis: 'x' },
        { name: 'right', a: 2, b: 1, c: 5, d: 6, n: [1, 0, 0], axis: 'x' },
        { name: 'top', a: 7, b: 6, c: 5, d: 4, n: [0, 1, 0], axis: 'y' },
        { name: 'bottom', a: 0, b: 1, c: 2, d: 3, n: [0, -1, 0], axis: 'y' }
    ];

    if (bracePattern === 'open_frame') {
        const gussetPts = [[0, 0], [0.22, 0], [0, 0.22]];
        const gussetGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036, 0.006, { axis: 'z', cornerRadius: 0.008 }));
        const gussetGeoX = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.036, 0.006, { axis: 'x', cornerRadius: 0.008 }));
        for (const sgnX of [-1, 1]) {
            for (const sgnZ of [-1, 1]) {
                const gz = makeMesh(`gusset_z_${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`, gussetGeoZ, matTrim);
                gz.position.set(sgnX * (L.cornerX - L.nodeHalf * 0.72), L.botY + L.nodeHalf * 0.72, sgnZ * L.cornerZ);
                if (sgnX > 0) gz.rotation.y = Math.PI;
                animGroup.add(gz);

                const gx = makeMesh(`gusset_x_${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`, gussetGeoX, matTrim);
                gx.position.set(sgnX * L.cornerX, L.topY - L.nodeHalf * 0.72, sgnZ * (L.cornerZ - L.nodeHalf * 0.72));
                gx.rotation.x = sgnZ > 0 ? Math.PI : Math.PI * 0.5;
                animGroup.add(gx);
            }
        }
        gussetGeoZ.dispose();
        gussetGeoX.dispose();
    } else {
        const xHubGeoX = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rDiag * 1.75), L.rDiag * 2.55, 0.008, { axis: 'x', bevelSegments: 1 }));
        const xHubGeoY = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rDiag * 1.75), L.rDiag * 2.55, 0.008, { axis: 'y', bevelSegments: 1 }));
        const xHubGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rDiag * 1.75), L.rDiag * 2.55, 0.008, { axis: 'z', bevelSegments: 1 }));
        const hubBoltGeoX = makeBeveledExtrude(makeOctPoints(L.rDiag * 0.72), L.rDiag * 2.85, 0.004, { axis: 'x', bevelSegments: 1 });
        const hubBoltGeoY = makeBeveledExtrude(makeOctPoints(L.rDiag * 0.72), L.rDiag * 2.85, 0.004, { axis: 'y', bevelSegments: 1 });
        const hubBoltGeoZ = makeBeveledExtrude(makeOctPoints(L.rDiag * 0.72), L.rDiag * 2.85, 0.004, { axis: 'z', bevelSegments: 1 });

        const shiftPt = (p, n, d) => [p[0] + n[0] * d, p[1] + n[1] * d, p[2] + n[2] * d];

        for (const f of faces) {
            const pA = corners[f.a];
            const pB = corners[f.b];
            const pC = corners[f.c];
            const pD = corners[f.d];
            const off = bracePattern === 'x_brace' ? 0.009 : 0.0;

            makeStrutBetween(`diag_${f.name}_1`, shiftPt(pA, f.n, off), shiftPt(pC, f.n, off), L.rDiag, matTrim, {
                radialSeg: 8, embed: 0.03, parent: animGroup
            });

            if (bracePattern === 'x_brace') {
                makeStrutBetween(`diag_${f.name}_2`, shiftPt(pB, f.n, -off), shiftPt(pD, f.n, -off), L.rDiag, matTrim, {
                    radialSeg: 8, embed: 0.03, parent: animGroup
                });
                const midX = (pA[0] + pC[0]) * 0.5;
                const midY = (pA[1] + pC[1]) * 0.5;
                const midZ = (pA[2] + pC[2]) * 0.5;
                const hGeo = f.axis === 'x' ? xHubGeoX : f.axis === 'y' ? xHubGeoY : xHubGeoZ;
                const bGeo = f.axis === 'x' ? hubBoltGeoX : f.axis === 'y' ? hubBoltGeoY : hubBoltGeoZ;
                const hub = makeMesh(`brace_hub_${f.name}`, hGeo, matPrimary);
                hub.position.set(midX, midY, midZ);
                const hBolt = makeMesh(`brace_bolt_${f.name}`, bGeo, matSteel);
                hBolt.position.set(midX, midY, midZ);
                animGroup.add(hub, hBolt);
            }
        }
        xHubGeoX.dispose();
        xHubGeoY.dispose();
        xHubGeoZ.dispose();
        hubBoltGeoX.dispose();
        hubBoltGeoY.dispose();
        hubBoltGeoZ.dispose();
    }

    if (hasCoreNode) {
        const coreCenter = [0, L.midY, 0];
        const tieIndices = [0, 2, 5, 7];
        for (let i = 0; i < tieIndices.length; i++) {
            makeStrutBetween(`core_tie_rod_${i + 1}`, corners[tieIndices[i]], coreCenter, L.rTie, matSteel, {
                radialSeg: 8, embed: 0.04, parent: animGroup
            });
        }

        const coreHousingGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeOctPoints(L.rCore), L.rCore * 1.48, 0.016, { axis: 'y', cornerRadius: 0.012, bevelSegments: 2 })
        );
        const coreHousing = markNamedPart(makeMesh('core_junction_housing', coreHousingGeo, matTrim));
        coreHousing.position.set(0, L.midY, 0);
        animGroup.add(coreHousing);
        coreHousingGeo.dispose();

        const coreRingGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeOctPoints(L.rCore * 1.12), 0.044, 0.008, { axis: 'y', bevelSegments: 1 })
        );
        for (const [ri, sy] of [[1, 1], [2, -1]]) {
            const ring = makeMesh(`core_flange_ring_${ri}`, coreRingGeo, matSteel);
            ring.position.set(0, L.midY + sy * (L.rCore * 0.56), 0);
            animGroup.add(ring);
        }
        coreRingGeo.dispose();

        const coreViewport = makeMesh('core_viewport_frame', makeRecessedPanel(L.rCore * 0.92, L.rCore * 0.72, 0.06, 0.024, 0.036, 0.006, { upAxis: '+z' }), matSteel);
        coreViewport.position.set(0, L.midY, L.rCore * 0.88);
        animGroup.add(coreViewport);

        const coreGlass = makeMesh('core_viewport_glass', makeRoundedBox(L.rCore * 0.78, L.rCore * 0.58, 0.014, 0.004, 1, 2.4), matGlass, false);
        coreGlass.position.set(0, L.midY, L.rCore * 0.90);
        animGroup.add(coreGlass);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.midY, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        }));
        const coreBeaconGeo = makeBeveledExtrude(makeOctPoints(L.rCore * 0.44), L.rCore * 1.62, 0.010, { axis: 'y', bevelSegments: 1 });
        const coreBeacon = markNamedPart(makeMesh('core_beacon_crystal', coreBeaconGeo, matGlow, false));
        corePivot.add(coreBeacon);
        coreBeaconGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.cubeH, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });
    addSocket('interior_socket', animGroup, [0, L.midY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_strut_cube_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}