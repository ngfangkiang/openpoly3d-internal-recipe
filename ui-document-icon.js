// Asset: ui_document_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Role: Apple Minimal SaaS / Vinyl Chibi 3D Document Showcase Icon (Dog-Ear Slab + Layered Sheet + Clip + Orbit Ring)
// Rig: handheld_showcase (core_pivot + ring_1_pivot + socket_label_anchor)

export const meta = {
    id: 'ui_document_icon',
    name: '3D Document Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'document', 'file', 'saas', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'emerald_sheet', 'amber_contract', 'frost_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        lineCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Cobalt Document',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.18, lineCount: 4, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Minimal Sheet',
            values: { colorway: 'emerald_sheet', accentColor: '', extrudeDepth: 0.14, lineCount: 2, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Executive Contract Folio',
            values: { colorway: 'amber_contract', accentColor: '', extrudeDepth: 0.26, lineCount: 5, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry File',
            values: { colorway: 'frost_obsidian', accentColor: '#00E5FF', extrudeDepth: 0.22, lineCount: 4, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Floating Signed Brief',
            values: { colorway: 'amber_contract', accentColor: '#FF9E2C', extrudeDepth: 0.18, lineCount: 3, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ui_folder_icon', 'ui_cloud_sync_icon', 'ui_shield_badge', 'ui_chart_card'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'emerald_sheet', 'amber_contract', 'frost_obsidian'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const lineCount = clampInt(options.lineCount, 2, 5, 4);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, lineCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { paper: '#F3F7FC', backPage: '#D6E2F0', metal: '#2F6FD6', trimDark: '#232934', glass: '#8FD3F4', glow: '#00E5FF', tag: 'DOC' },
        emerald_sheet: { paper: '#F2FAF6', backPage: '#D2EAE0', metal: '#2F8F63', trimDark: '#222D2A', glass: '#9CE8C8', glow: '#3FB950', tag: 'XLS' },
        amber_contract: { paper: '#FCF6EC', backPage: '#EADBC5', metal: '#D49A3A', trimDark: '#2C2520', glass: '#F6D396', glow: '#FF9E2C', tag: 'PDF' },
        frost_obsidian: { paper: '#DCE4EE', backPage: '#B9C6D6', metal: '#4B5B73', trimDark: '#1A1F29', glass: '#8FD3F4', glow: '#00E5FF', tag: 'LOG' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const docW = 0.68 * S;
    const docH = 0.86 * S;
    const docD = extrudeDepth * S;
    const plinthH = 0.15 * S;
    const stemH = 0.16 * S;
    const docCenterY = hasPedestal ? (plinthH + stemH + docH * 0.5) : 0;

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.56 * S,
        stemH,
        docW,
        docH,
        docD,
        docCenterY,
        foldSize: 0.20 * S,
        flapD: 0.044 * S,
        rSeal: 0.105 * S,
        rDock: 0.115 * S,
        rOrbit: 0.54 * S,
        rNode: 0.030 * S,
        rRivet: 0.017 * S
    });

    const matPaper = makeMat('mat_doc_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.45
    });
    const matBackPage = makeMat('mat_doc_back_page', 'secondary_trim', {
        color: pal.backPage, roughness: 0.52, metalness: 0.05
    });
    const matMetal = makeMat('mat_doc_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrimDark = makeMat('mat_doc_trim_dark', 'secondary_trim', {
        color: pal.trimDark, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_doc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_doc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_doc_paper) matByName.mat_doc_paper.color.set(p.paper);
        if (matByName.mat_doc_back_page) matByName.mat_doc_back_page.color.set(p.backPage);
        if (matByName.mat_doc_metal) matByName.mat_doc_metal.color.set(p.metal);
        if (matByName.mat_doc_trim_dark) matByName.mat_doc_trim_dark.color.set(p.trimDark);
        if (matByName.mat_doc_glass) matByName.mat_doc_glass.color.set(p.glass);
        if (matByName.mat_doc_glow) {
            matByName.mat_doc_glow.color.set(g);
            setDayEmissive(matByName.mat_doc_glow, g, 0.35);
            setNightEmissive(matByName.mat_doc_glow, g, 1.55);
        }
    });

    // 1. Primary Document Slab (Dog-Ear Pentagon Extrusion)
    const hw = L.docW * 0.5;
    const hh = L.docH * 0.5;
    const docPts = [
        [-hw, -hh],
        [hw, -hh],
        [hw, hh - L.foldSize],
        [hw - L.foldSize, hh],
        [-hw, hh]
    ];
    const docGeo = makeBeveledExtrude(docPts, L.docD, 0.022 * S, {
        axis: 'z', cornerRadius: 0.042 * S, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
    });
    const docMain = markNamedPart(makeMesh('doc_main_body', docGeo, matPaper));
    docMain.position.set(0, L.docCenterY, 0);
    animGroup.add(docMain);

    // 2. Hero Asymmetric Dog-Ear Folded Flap (Top-Right Corner)
    const flapPts = [
        [hw - L.foldSize, hh - L.foldSize],
        [hw, hh - L.foldSize],
        [hw - L.foldSize, hh]
    ];
    const flapGeo = makeBeveledExtrude(flapPts, L.flapD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.16
    });
    const dogEarFlap = markNamedPart(makeMesh('doc_dogear_flap', flapGeo, matMetal));
    dogEarFlap.position.set(0, L.docCenterY, L.docD * 0.5 + L.flapD * 0.5 - 0.012 * S);
    animGroup.add(dogEarFlap);

    // 3. Layered Secondary Back Sheet (Multi-Page Depth & Silhouette)
    const backSheetGeo = makeRoundedBox(L.docW * 0.92, L.docH * 0.90, 0.042 * S, 0.024 * S, 2, roleProfile.smoothness);
    const backSheet = markNamedPart(makeMesh('doc_back_sheet', backSheetGeo, matBackPage));
    backSheet.position.set(-0.042 * S, L.docCenterY - 0.028 * S, -L.docD * 0.5 - 0.010 * S);
    backSheet.rotation.z = 0.045;
    animGroup.add(backSheet);

    // 4. Front Recessed Content Bay + Glass Accent Strip
    const frontRecess = makeMesh(
        'doc_front_recess',
        makeRecessedPanel(L.docW * 0.78, L.docH * 0.54, 0.036 * S, 0.024 * S, 0.020 * S, 0.006 * S),
        matBackPage
    );
    frontRecess.position.set(0, L.docCenterY - 0.045 * S, L.docD * 0.5 - 0.008 * S);
    animGroup.add(frontRecess);

    const glassStrip = makeMesh(
        'doc_glass_bar',
        makeRoundedBox(L.docW * 0.70, 0.030 * S, 0.022 * S, 0.008 * S, 2, 2.5),
        matGlass,
        false
    );
    glassStrip.position.set(0, L.docCenterY + L.docH * 0.185, L.docD * 0.5 + 0.005 * S);
    animGroup.add(glassStrip);

    // 5. Header File-Type Badge + 512px Canvas Decal
    const headerPill = markNamedPart(makeMesh(
        'doc_header_pill',
        makeRoundedBox(0.26 * S, 0.105 * S, 0.036 * S, 0.018 * S, 2, 2.6),
        matMetal
    ));
    headerPill.position.set(-0.145 * S, L.docCenterY + L.docH * 0.315, L.docD * 0.5 + 0.008 * S);
    animGroup.add(headerPill);

    const matHeaderDecal = makeCanvasDecal('mat_doc_header_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(62, h * 0.5, 22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.tag, 106, h * 0.53, w - 130);
    }, {
        width: 384, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('doc_header_decal', headerPill, matHeaderDecal, [0.22 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Sculpted 3D Text Line Bars + Glowing Margin Bullets (Structural Knob: lineCount)
    const lineFracs = [0.76, 0.92, 0.84, 0.64, 0.50];
    const topLineY = L.docCenterY + L.docH * 0.095;
    const lineSpanY = L.docH * 0.34;
    const lineStepY = lineCount > 1 ? lineSpanY / (lineCount - 1) : 0;
    const maxBarW = L.docW * 0.56;
    const leftEdgeX = -L.docW * 0.27;
    const bulletGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);

    for (let i = 0; i < lineCount; i++) {
        const yPos = topLineY - i * lineStepY;
        const barW = maxBarW * (lineFracs[i] || 0.7);
        const barH = (i === 0 ? 0.036 : 0.026) * S;
        const barGeo = makeRoundedBox(barW, barH, 0.026 * S, 0.009 * S, 2, 2.5);
        const barMesh = makeMesh(`doc_text_line_${i + 1}`, barGeo, i === 0 ? matMetal : matTrimDark);
        barMesh.position.set(leftEdgeX + barW * 0.5, yPos, L.docD * 0.5 + 0.004 * S);
        animGroup.add(barMesh);

        const bullet = makeMesh(`doc_line_bullet_${i + 1}`, bulletGeo, i === 0 ? matGlow : matMetal, false);
        bullet.position.set(leftEdgeX - 0.044 * S, yPos, L.docD * 0.5 + 0.006 * S);
        animGroup.add(bullet);
    }
    bulletGeo.dispose();

    // 7. Top Binder Clip Assembly (Top-Down & Back-3/4 Interest)
    const clipX = -0.10 * S;
    const clipTopY = L.docCenterY + hh;
    const clipSpine = markNamedPart(makeMesh(
        'doc_clip_spine',
        makeRoundedBox(0.22 * S, 0.044 * S, L.docD + 0.052 * S, 0.012 * S, 2, 2.5),
        matTrimDark
    ));
    clipSpine.position.set(clipX, clipTopY + 0.006 * S, 0);
    const clipJawF = makeMesh('doc_clip_jaw_f', makeRoundedBox(0.19 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.4), matMetal);
    clipJawF.position.set(clipX, clipTopY - 0.024 * S, L.docD * 0.5 + 0.016 * S);
    const clipJawB = makeMesh('doc_clip_jaw_b', makeRoundedBox(0.19 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.4), matMetal);
    clipJawB.position.set(clipX, clipTopY - 0.024 * S, -L.docD * 0.5 - 0.016 * S);
    const clipBailGeo = makeTaperedTube([
        [clipX - 0.072 * S, clipTopY + 0.012 * S, 0],
        [clipX - 0.082 * S, clipTopY + 0.078 * S, 0],
        [clipX - 0.036 * S, clipTopY + 0.118 * S, 0],
        [clipX + 0.036 * S, clipTopY + 0.118 * S, 0],
        [clipX + 0.082 * S, clipTopY + 0.078 * S, 0],
        [clipX + 0.072 * S, clipTopY + 0.012 * S, 0]
    ], 0.012 * S, 18, 8, { widthHint: [0, 0, 1] });
    const clipBail = makeMesh('doc_clip_bail', clipBailGeo, matMetal);
    animGroup.add(clipSpine, clipJawF, clipJawB, clipBail);

    // 8. Rear Structural Polish (Back-3/4 Inspection)
    const rearRecess = makeMesh(
        'doc_rear_recess',
        makeRecessedPanel(L.docW * 0.62, L.docH * 0.56, 0.036 * S, 0.026 * S, 0.020 * S, 0.006 * S),
        matTrimDark
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.docCenterY, -L.docD * 0.5 + 0.010 * S);
    animGroup.add(rearRecess);

    const dockLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rDock, 0],
        [L.rDock, 0.018 * S],
        [L.rDock * 0.72, 0.024 * S],
        [L.rDock * 0.62, 0.012 * S],
        [0, 0.012 * S]
    ], 20);
    const rearDock = makeMesh('doc_rear_dock_ring', dockLatheGeo, matMetal);
    rearDock.rotation.x = -Math.PI * 0.5;
    rearDock.position.set(0, L.docCenterY, -L.docD * 0.5 - 0.012 * S);
    animGroup.add(rearDock);

    const ribGeo = makeRoundedBox(0.032 * S, L.docH * 0.52, 0.024 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`doc_rear_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matMetal);
        rib.position.set(sx * (L.docW * 0.34), L.docCenterY, -L.docD * 0.5 - 0.010 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [-hw * 0.76, hh * 0.78],
        [-hw * 0.76, -hh * 0.78],
        [hw * 0.76, -hh * 0.78],
        [hw * 0.56, hh * 0.38]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const rv = makeMesh(`doc_rear_rivet_${idx + 1}`, rivetGeo, matMetal);
        rv.position.set(rx, L.docCenterY + ry, -L.docD * 0.5 - 0.010 * S);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 9. Verification Seal Bezel + Spinning Energy Core (core_pivot)
    const sealX = hw * 0.54;
    const sealY = L.docCenterY - hh * 0.62;
    const sealGeo = makeLatheProfile([
        [0, 0],
        [L.rSeal, 0],
        [L.rSeal, 0.026 * S],
        [L.rSeal * 0.78, 0.034 * S],
        [L.rSeal * 0.68, 0.014 * S],
        [0, 0.014 * S]
    ], 20);
    const sealBezel = markNamedPart(makeMesh('doc_seal_bezel', sealGeo, matMetal));
    sealBezel.rotation.x = Math.PI * 0.5;
    sealBezel.position.set(sealX, sealY, L.docD * 0.5 - 0.004 * S);
    animGroup.add(sealBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [sealX, sealY, L.docD * 0.5 + 0.044 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'doc_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))),
        matGlow,
        false
    );
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    // 10. Orbiting Sync Ring + Satellite Data Beads (ring_1_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.docCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.42, 0, 0.24] });
    const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
    const orbitRing = makeMesh('doc_orbit_ring', ringGeo, matMetal, false);
    orbitRing.userData.allowFloat = true;
    ringOffset.add(orbitRing);
    ringGeo.dispose();

    const nodeGeo = new THREE.SphereGeometry(L.rNode, 10, 8);
    for (const sx of [-1, 1]) {
        const node = makeMesh(`doc_orbit_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
        node.position.set(sx * L.rOrbit, 0, 0);
        node.userData.allowFloat = true;
        ringOffset.add(node);
    }
    nodeGeo.dispose();

    // 11. Optional Display Pedestal, Cradle Stem & Front Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6),
            matTrimDark
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_doc_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('DOCUMENT v1.0', 38, h * 0.38, w - 76);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(38, h * 0.66, w * 0.52, 14);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.066 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('showcase_stem', makeRoundedBox(0.15 * S, L.stemH + 0.05 * S, 0.14 * S, 0.024 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const collarBot = makeMesh('showcase_stem_collar_bot', makeRoundedBox(0.24 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, 2.5), matPaper);
        collarBot.position.set(0, L.plinthH + 0.014 * S, 0);
        const cradleBar = makeMesh('showcase_cradle_bar', makeRoundedBox(0.36 * S, 0.044 * S, L.docD + 0.045 * S, 0.014 * S, 2, 2.5), matMetal);
        cradleBar.position.set(0, L.plinthH + L.stemH + 0.008 * S, 0);
        animGroup.add(stem, collarBot, cradleBar);
    }

    // 12. Standard Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.docCenterY + hh + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_doc_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}