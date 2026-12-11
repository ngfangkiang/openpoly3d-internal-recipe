// Asset: office_conference_table | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Architectural boat-shaped executive conference table with hinged recessed power hub,
// sliding presenter media drawer, cantilevered aluminum trestle legs, and optional smart conference pod.

export const meta = {
    id: 'office_conference_table',
    name: 'Office Conference Table',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.45,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['conference_table', 'openable_cable_hatch', 'openable_drawer', 'surface_placement'],
    sceneTags: ['conference_table', 'meeting_table', 'office', 'boardroom', 'furniture', 'workstation', 'office_tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'walnut_aluminum',
            options: ['walnut_aluminum', 'nordic_oak', 'executive_obsidian']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.40, min: 1.80, max: 3.00, step: 0.20 },
        hasConferencePod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Executive Boardroom',
            values: {
                colorway: 'walnut_aluminum', accentColor: '', tableLength: 2.40,
                hasConferencePod: true, openAmount: 0.0, nightMode: false, scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Huddle Table',
            values: {
                colorway: 'nordic_oak', accentColor: '', tableLength: 1.80,
                hasConferencePod: false, openAmount: 0.0, nightMode: false, scale: 0.90
            }
        },
        grand_max: {
            label: 'Grand Open Boardroom',
            values: {
                colorway: 'executive_obsidian', accentColor: '', tableLength: 3.00,
                hasConferencePod: true, openAmount: 0.8, nightMode: false, scale: 1.10
            }
        },
        night_or_state: {
            label: 'Late Night Briefing',
            values: {
                colorway: 'executive_obsidian', accentColor: '#00E5FF', tableLength: 2.60,
                hasConferencePod: true, openAmount: 0.6, nightMode: true, scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Minimal Nordic Table',
            values: {
                colorway: 'nordic_oak', accentColor: '#FF9E2C', tableLength: 2.20,
                hasConferencePod: false, openAmount: 0.4, nightMode: false, scale: 1.0
            }
        }
    },
    relatedAssets: [
        'office_ergonomic_chair',
        'office_presentation_whiteboard',
        'office_credenza_cabinet',
        'office_monitor_stand'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        mountOnBounds, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_aluminum', 'nordic_oak', 'executive_obsidian'], 'walnut_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.80, 3.00, 2.40);
    const hasConferencePod = options.hasConferencePod !== undefined ? Boolean(options.hasConferencePod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasConferencePod, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        walnut_aluminum: {
            wood: '#7E5130',
            skirt: '#4F321E',
            frame: '#AEB8C4',
            trim: '#D4A24C',
            leather: '#31444A',
            pod: '#363C46',
            ceramic: '#F2ECE1',
            rubber: '#272B33',
            glow: '#00E5FF'
        },
        nordic_oak: {
            wood: '#D6B68B',
            skirt: '#A9885F',
            frame: '#C2CCD6',
            trim: '#8A96A4',
            leather: '#2F6FD6',
            pod: '#444C58',
            ceramic: '#FFF6E5',
            rubber: '#2E333B',
            glow: '#FF9E2C'
        },
        executive_obsidian: {
            wood: '#3D424D',
            skirt: '#262A32',
            frame: '#5A6370',
            trim: '#D4A24C',
            leather: '#6B2F3A',
            pod: '#2A2F38',
            ceramic: '#DCE3EC',
            rubber: '#1E2228',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_aluminum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.50),
        tableW: tableLength * S,
        tableH: 0.75 * S,
        tableD: 1.12 * S,
        endD: 0.88 * S,
        topThick: 0.052 * S,
        skirtThick: 0.028 * S,
        legX: tableLength * 0.34 * S,
        footSpanZ: 0.76 * S,
        footH: 0.042 * S,
        glideH: 0.018 * S,
        spineY: 0.652 * S,
        spineH: 0.072 * S,
        spineD: 0.24 * S,
        columnW: 0.26 * S,
        columnD: 0.20 * S,
        hubW: 0.44 * S,
        hubD: 0.20 * S,
        hubH: 0.048 * S,
        hubZ: -0.10 * S,
        lidThick: 0.016 * S,
        drawerW: 0.42 * S,
        drawerH: 0.072 * S,
        drawerD: 0.30 * S,
        drawerStroke: 0.22 * S,
        rPod: 0.115 * S,
        podH: 0.046 * S,
        podZ: 0.18 * S,
        rGlide: 0.026 * S,
        rMug: 0.042 * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.70,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matSkirt = makeMat('mat_table_skirt', 'wood_natural', {
        color: pal.skirt,
        roughness: 0.76,
        metalness: 0.02
    });
    const matFrame = makeMat('mat_table_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_table_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_table_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matPod = makeMat('mat_table_pod', 'primary_surface', {
        color: pal.pod,
        roughness: 0.46,
        metalness: 0.06
    });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', {
        color: pal.ceramic,
        roughness: 0.28,
        metalness: 0.04
    });
    const matRubber = makeMat('mat_table_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matCork = makeMat('mat_table_cork', 'secondary_trim', {
        color: '#B68A5A',
        roughness: 0.86,
        metalness: 0.01,
        microKind: 'cork'
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_table_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOARDROOM SERIES', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('EXEC-CONF // V1.0', w * 0.5, h * 0.68, w - 44);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    const matPodDial = makeCanvasDecal('mat_pod_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4B5563';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        const icons = ['MIC', 'VOL+', 'CALL', 'VOL-'];
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 - Math.PI * 0.5;
            const ix = cx + Math.cos(ang) * r * 0.62;
            const iy = cy + Math.sin(ang) * r * 0.62;
            ctx.fillText(icons[i], ix, iy, 64);
        }
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('LIVE', cx, cy, 56);
    }, {
        width: 256,
        height: 256,
        roughness: 0.22,
        metalness: 0.12,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    const matTabletScreen = makeCanvasDecal('mat_tablet_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121A26';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2C40';
        ctx.fillRect(14, 14, w - 28, 44);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROOM 4A · IN SESSION', 26, 36, w - 52);
        ctx.fillStyle = '#E6EEF8';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('Q4 Product Review', 26, 94, w - 52);
        ctx.fillStyle = '#94A3B8';
        ctx.font = '18px sans-serif';
        ctx.fillText('14:00 - 15:00  |  8 Attendees', 26, 128, w - 52);
        ctx.fillStyle = '#1F3A52';
        ctx.fillRect(26, 158, 120, 46);
        ctx.fillStyle = '#2A4E3F';
        ctx.fillRect(160, 158, 120, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SHARE', 86, 181, 104);
        ctx.fillText('JOIN', 220, 181, 104);
    }, {
        width: 320,
        height: 224,
        roughness: 0.14,
        metalness: 0.10,
        transparent: false,
        dayEmissive: '#38BDF8',
        dayEmissiveIntensity: 0.18,
        nightEmissive: '#38BDF8',
        nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_aluminum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_skirt) matByName.mat_table_skirt.color.set(p.skirt);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_table_pod) matByName.mat_table_pod.color.set(p.pod);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_rubber) matByName.mat_table_rubber.color.set(p.rubber);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.30);
            setNightEmissive(matByName.mat_table_glow, g, 1.55);
        }
        if (matByName.mat_pod_dial_decal) {
            setDayEmissive(matByName.mat_pod_dial_decal, g, 0.12);
            setNightEmissive(matByName.mat_pod_dial_decal, g, 0.75);
        }
    });

    const makeBoatPts = (halfW, halfMidD, halfEndD) => [
        [-halfW, -halfEndD],
        [-halfW * 0.52, -halfMidD],
        [halfW * 0.52, -halfMidD],
        [halfW, -halfEndD],
        [halfW, halfEndD],
        [halfW * 0.52, halfMidD],
        [-halfW * 0.52, halfMidD],
        [-halfW, halfEndD]
    ];

    const topGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(
            makeBoatPts(L.tableW * 0.5, L.tableD * 0.5, L.endD * 0.5),
            L.topThick,
            0.011 * S,
            { axis: 'y', cornerRadius: 0.16 * S, cornerSegments: 5, bevelSegments: 2 }
        ),
        0.10
    );
    const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const skirtGeo = makeBeveledExtrude(
        makeBoatPts(L.tableW * 0.5 - 0.045 * S, L.tableD * 0.5 - 0.045 * S, L.endD * 0.5 - 0.045 * S),
        L.skirtThick,
        0.006 * S,
        { axis: 'y', cornerRadius: 0.14 * S, cornerSegments: 4, bevelSegments: 1 }
    );
    const skirtMesh = markNamedPart(makeMesh('table_under_skirt', skirtGeo, matSkirt));
    skirtMesh.position.set(0, L.tableH - L.topThick - L.skirtThick * 0.5 + 0.004 * S, 0);
    animGroup.add(skirtMesh);

    const baseGroup = makeGroup('table_base_assembly');
    animGroup.add(baseGroup);

    const spineMain = markNamedPart(makeMesh(
        'table_central_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.legX * 2.04, L.spineH, L.spineD, 0.012 * S, 2, L.smooth)),
        matFrame
    ));
    spineMain.position.set(0, L.spineY, 0);
    baseGroup.add(spineMain);

    const cableTrough = markNamedPart(makeMesh(
        'table_cable_trough',
        makeRecessedPanel(L.legX * 1.48, 0.078 * S, 0.16 * S, 0.014 * S, 0.062 * S, 0.005 * S, { upAxis: '+y' }),
        matRubber
    ));
    cableTrough.position.set(0, L.spineY - L.spineH * 0.5 - 0.028 * S, -0.02 * S);
    baseGroup.add(cableTrough);

    const colBotY = 0.036 * S;
    const colTopY = L.spineY + 0.015 * S;
    const colH = colTopY - colBotY;
    const cableCol = markNamedPart(makeMesh(
        'table_cable_riser_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.columnW, colH, L.columnD, 0.018 * S, 2, L.smooth)),
        matFrame
    ));
    cableCol.position.set(0, colBotY + colH * 0.5, 0);
    baseGroup.add(cableCol);

    const colPlinth = makeMesh(
        'table_cable_riser_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.columnW + 0.09 * S, 0.044 * S, L.columnD + 0.09 * S, 0.014 * S, 2, L.smooth)),
        matRubber
    );
    colPlinth.position.set(0, 0.022 * S, 0);
    baseGroup.add(colPlinth);

    const colTrimBand = makeMesh(
        'table_cable_riser_collar',
        makeRoundedBox(L.columnW + 0.022 * S, 0.024 * S, L.columnD + 0.022 * S, 0.008 * S, 1, 2.5),
        matTrim
    );
    colTrimBand.position.set(0, 0.056 * S, 0);
    baseGroup.add(colTrimBand);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const louverPanel = markNamedPart(makeMesh(
            `table_riser_panel_${tag}`,
            makeRecessedPanel(L.columnW * 0.76, colH * 0.72, 0.024 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: sz > 0 ? '+z' : '-z' }),
            matPod
        ));
        louverPanel.position.set(0, colBotY + colH * 0.48, sz * (L.columnD * 0.5 + 0.006 * S));
        baseGroup.add(louverPanel);

        for (let i = 0; i < 4; i++) {
            const slat = makeMesh(
                `table_riser_louver_${tag}_${i}`,
                makeRoundedBox(L.columnW * 0.54, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4),
                matTrim
            );
            slat.position.set(0, colBotY + colH * (0.28 + i * 0.11), sz * (L.columnD * 0.5 + 0.010 * S));
            baseGroup.add(slat);
        }
    }

    const plaqueFrame = makeMesh(
        'table_brand_plaque_frame',
        makeRoundedBox(0.16 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matTrim
    );
    mountOnBounds(plaqueFrame, cableCol, '+z', 0.002 * S, [0, colH * 0.34, 0], baseGroup);
    mountSurfaceDecal('table_brand_plaque_face', plaqueFrame, matPlaqueDecal, [0.142 * S, 0.056 * S], {
        face: '+z',
        surfaceOffset: 0.0035 * S,
        parent: baseGroup
    });

    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rGlide, 0],
        [L.rGlide * 0.94, L.glideH],
        [L.rGlide * 0.65, L.glideH + 0.014 * S],
        [0, L.glideH + 0.014 * S]
    ], lodSeg(12, 8));

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legX;

        const footBeam = markNamedPart(makeMesh(
            `table_trestle_foot_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH, L.footSpanZ, 0.016 * S, 2, L.smooth)),
            matFrame
        ));
        footBeam.position.set(lx, L.glideH + L.footH * 0.5 - 0.004 * S, 0);
        baseGroup.add(footBeam);

        const saddle = markNamedPart(makeMesh(
            `table_trestle_saddle_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, L.tableD * 0.64, 0.012 * S, 2, L.smooth)),
            matFrame
        ));
        saddle.position.set(lx, L.tableH - L.topThick - L.skirtThick - 0.012 * S, 0);
        baseGroup.add(saddle);

        const capTrim = makeMesh(
            `table_trestle_trim_${side}`,
            makeRoundedBox(0.092 * S, 0.018 * S, 0.16 * S, 0.006 * S, 1, 2.5),
            matTrim
        );
        capTrim.position.set(lx, L.glideH + L.footH + 0.004 * S, 0);
        baseGroup.add(capTrim);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const glide = makeMesh(`table_glide_${side}_${zTag}`, glideGeo, matRubber);
            glide.position.set(lx, 0, sz * (L.footSpanZ * 0.41));
            baseGroup.add(glide);

            makeStrutBetween(
                `table_leg_strut_${side}_${zTag}`,
                [lx, L.glideH + L.footH * 0.65, sz * (L.footSpanZ * 0.30)],
                [lx, L.tableH - L.topThick - L.skirtThick - 0.015 * S, sz * (L.tableD * 0.24)],
                [0.032 * S, 0.026 * S],
                matFrame,
                { parent: baseGroup, embed: 0.022 * S, radialSeg: lodSeg(10, 8) }
            );
        }

        makeStrutBetween(
            `table_leg_crossbar_${side}`,
            [lx, 0.28 * S, -L.footSpanZ * 0.26],
            [lx, 0.28 * S, L.footSpanZ * 0.26],
            0.016 * S,
            matTrim,
            { parent: baseGroup, embed: 0.020 * S, radialSeg: 8 }
        );

        makeStrutBetween(
            `table_diagonal_brace_${side}`,
            [lx - sx * 0.02 * S, 0.30 * S, 0],
            [sx * (L.columnW * 0.42), L.spineY - 0.02 * S, 0],
            0.018 * S,
            matFrame,
            { parent: baseGroup, embed: 0.022 * S, radialSeg: 8 }
        );
    }
    glideGeo.dispose();

    const hubBezel = markNamedPart(makeMesh(
        'power_hub_recessed_bay',
        makeRecessedPanel(L.hubW, L.hubH, L.hubD, 0.022 * S, L.hubH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matTrim
    ));
    hubBezel.position.set(0, L.tableH - L.hubH * 0.5 + 0.010 * S, L.hubZ);
    animGroup.add(hubBezel);

    const hubFloorY = L.tableH - L.hubH * 0.22;
    for (let i = -1; i <= 1; i++) {
        const outletBlock = makeMesh(
            `power_hub_outlet_${i + 1}`,
            makeRoundedBox(0.088 * S, 0.016 * S, 0.072 * S, 0.004 * S, 1, 2.4),
            matRubber
        );
        outletBlock.position.set(i * 0.115 * S, hubFloorY, L.hubZ + 0.010 * S);
        animGroup.add(outletBlock);
    }
    const hubLedStrip = makeMesh(
        'power_hub_status_led',
        makeRoundedBox(L.hubW * 0.72, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2),
        matGlow,
        false
    );
    hubLedStrip.position.set(0, hubFloorY + 0.006 * S, L.hubZ - L.hubD * 0.30);
    animGroup.add(hubLedStrip);

    const lidPivot = markNamedPart(mountPivotAtLocal(
        'lid_pivot',
        animGroup,
        [0, L.tableH + 0.010 * S, L.hubZ - L.hubD * 0.5 + 0.016 * S],
        {
            role: 'cable_hatch_lid',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-85, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', {
        rot: [-openAmount * (76 * Math.PI / 180), 0, 0]
    });
    const lidSlab = markNamedPart(makeMesh(
        'power_hub_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hubW - 0.020 * S, L.lidThick, L.hubD - 0.022 * S, 0.005 * S, 2, 2.5)),
        matFrame
    ));
    lidSlab.position.set(0, L.lidThick * 0.5, (L.hubD - 0.022 * S) * 0.5);
    const lidNotch = makeMesh(
        'power_hub_lid_handle',
        makeRoundedBox(0.11 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.4),
        matTrim
    );
    lidNotch.position.set(0, L.lidThick + 0.003 * S, L.hubD - 0.048 * S);
    lidOff.add(lidSlab, lidNotch);

    const drawerY = L.tableH - L.topThick - L.skirtThick - L.drawerH * 0.5 + 0.004 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_media_pivot',
        animGroup,
        [0, drawerY, L.tableD * 0.5 - 0.14 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
        pos: [0, 0, openAmount * L.drawerStroke]
    });
    const drawerBox = markNamedPart(makeMesh(
        'media_drawer_tray',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matPod
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'media_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matSkirt
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'media_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matTrim
    );
    drawerPull.position.set(0, 0, 0.024 * S);
    const clickerBody = makeMesh(
        'media_presenter_clicker',
        makeRoundedBox(0.036 * S, 0.016 * S, 0.125 * S, 0.006 * S, 1, 2.4),
        matFrame
    );
    clickerBody.position.set(-0.07 * S, -0.010 * S, -L.drawerD * 0.48);
    clickerBody.rotation.y = 0.08;
    const dongleBody = makeMesh(
        'media_hdmi_dongle',
        makeRoundedBox(0.052 * S, 0.014 * S, 0.072 * S, 0.005 * S, 1, 2.4),
        matRubber
    );
    dongleBody.position.set(0.08 * S, -0.011 * S, -L.drawerD * 0.44);
    dongleBody.rotation.y = -0.12;
    drawerOff.add(drawerBox, drawerFront, drawerPull, clickerBody, dongleBody);

    if (hasConferencePod) {
        const podGeo = makeLatheProfile([
            [0, 0],
            [L.rPod * 0.92, 0],
            [L.rPod, 0.012 * S],
            [L.rPod * 0.96, L.podH * 0.72],
            [L.rPod * 0.78, L.podH],
            [0, L.podH]
        ], lodSeg(16, 12));
        const podMesh = markNamedPart(makeMesh('conference_speaker_pod', podGeo, matPod));
        podMesh.position.set(0, L.tableH, L.podZ);
        animGroup.add(podMesh);
        podGeo.dispose();

        const podRingGeo = makeLatheProfile([
            [0, 0],
            [L.rPod * 0.98, 0],
            [L.rPod * 1.01, 0.006 * S],
            [L.rPod * 0.97, 0.010 * S],
            [0, 0.010 * S]
        ], lodSeg(16, 12));
        const podRing = makeMesh('conference_pod_led_ring', podRingGeo, matGlow, false);
        podRing.position.set(0, L.tableH + 0.010 * S, L.podZ);
        animGroup.add(podRing);
        podRingGeo.dispose();

        const dialDiam = L.rPod * 0.78 * 2 * 0.88;
        mountSurfaceDecal('conference_pod_dial', podMesh, matPodDial, [dialDiam, dialDiam], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0035 * S,
            parent: animGroup
        });

        const tabX = -L.tableW * 0.25;
        const tabZ = 0.22 * S;
        const tabStand = makeMesh(
            'meeting_tablet_stand',
            makeRoundedBox(0.16 * S, 0.032 * S, 0.11 * S, 0.008 * S, 2, 2.5),
            matFrame
        );
        tabStand.position.set(tabX, L.tableH + 0.016 * S, tabZ);
        tabStand.rotation.y = 0.16;
        animGroup.add(tabStand);

        const tabChassis = markNamedPart(makeMesh(
            'meeting_tablet_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.165 * S, 0.014 * S, 0.006 * S, 2, 2.5)),
            matPod
        ));
        tabChassis.position.set(tabX, L.tableH + 0.088 * S, tabZ + 0.010 * S);
        tabChassis.rotation.set(-0.56, 0.16, 0);
        animGroup.add(tabChassis);
        mountSurfaceDecal('meeting_tablet_screen', tabChassis, matTabletScreen, [0.214 * S, 0.142 * S], {
            face: '+z',
            surfaceOffset: 0.0035 * S,
            parent: animGroup
        });

        const folioSlots = [
            { x: L.tableW * 0.27, z: 0.24 * S, yaw: -0.06 + (rand() - 0.5) * 0.05 },
            { x: -L.tableW * 0.26, z: -0.22 * S, yaw: 0.07 + (rand() - 0.5) * 0.05 }
        ];
        for (const [idx, slot] of folioSlots.entries()) {
            const folio = makeMesh(
                `meeting_leather_folio_${idx + 1}`,
                makeRoundedBox(0.24 * S, 0.014 * S, 0.30 * S, 0.005 * S, 1, 2.5),
                matLeather
            );
            folio.position.set(slot.x, L.tableH + 0.007 * S, slot.z);
            folio.rotation.y = slot.yaw;
            animGroup.add(folio);

            const pen = makeMesh(
                `meeting_pen_${idx + 1}`,
                makeRoundedBox(0.010 * S, 0.010 * S, 0.14 * S, 0.004 * S, 1, 2.4),
                matTrim
            );
            pen.position.set(slot.x + 0.07 * S, L.tableH + 0.018 * S, slot.z);
            pen.rotation.y = slot.yaw + 0.14;
            animGroup.add(pen);
        }

        const mugX = L.tableW * 0.28;
        const mugZ = -0.20 * S;
        const coaster = makeMesh(
            'meeting_mug_coaster',
            makeLatheProfile([[0, 0], [L.rMug * 1.24, 0], [L.rMug * 1.24, 0.008 * S], [0, 0.008 * S]], 12),
            matCork
        );
        coaster.position.set(mugX, L.tableH, mugZ);
        const mugGeo = makeLatheProfile([
            [0, 0],
            [L.rMug * 0.86, 0],
            [L.rMug, 0.018 * S],
            [L.rMug * 0.98, 0.092 * S],
            [L.rMug * 0.84, 0.092 * S],
            [L.rMug * 0.82, 0.020 * S],
            [0, 0.020 * S]
        ], lodSeg(14, 10));
        const mug = makeMesh('meeting_coffee_mug', mugGeo, matCeramic);
        mug.position.set(mugX, L.tableH + 0.007 * S, mugZ);
        animGroup.add(coaster, mug);
        mugGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', lidOff, [0, L.lidThick, (L.hubD - 0.022 * S) * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('slot_1', animGroup, [-L.tableW * 0.34, L.tableH, 0.28 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_2', animGroup, [L.tableW * 0.34, L.tableH, -0.28 * S], [0, Math.PI, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([topMesh, skirtMesh], { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(baseGroup, { name: 'col_table_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}