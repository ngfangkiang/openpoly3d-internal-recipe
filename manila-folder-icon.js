// Asset: manila_folder_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center
// Tactile 3D Manila Folder Icon with asymmetric index tab, hinged front flap, staggered paper stack, and orbiting status badge.

export const meta = {
    id: 'manila_folder_icon',
    name: 'Manila Folder 3D Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'hinged_flap'],
    sceneTags: ['ui', 'icon', 'folder', 'manila', 'office', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_manila', options: ['classic_manila', 'saas_cobalt', 'emerald_archive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.16, max: 0.28, step: 0.04 },
        docCount: { type: 'integer', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        hasOrbitBadge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Manila Hero',
            values: { colorway: 'classic_manila', accentColor: '', extrudeDepth: 0.20, docCount: 3, hasOrbitBadge: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Cobalt Icon',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.16, docCount: 1, hasOrbitBadge: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full Archive Folder',
            values: { colorway: 'classic_manila', accentColor: '#FF9E2C', extrudeDepth: 0.28, docCount: 4, hasOrbitBadge: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Cloud Sync',
            values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.20, docCount: 2, hasOrbitBadge: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Emerald Empty',
            values: { colorway: 'emerald_archive', accentColor: '#3FB950', extrudeDepth: 0.24, docCount: 0, hasOrbitBadge: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cloud_sync_icon', 'document_stack_icon', 'padlock_security_icon', 'search_magnifier_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_manila', 'saas_cobalt', 'emerald_archive'], 'classic_manila');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.28, 0.20);
    const docCount = clampInt(options.docCount, 0, 4, 3);
    const hasOrbitBadge = options.hasOrbitBadge !== undefined ? Boolean(options.hasOrbitBadge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, docCount, hasOrbitBadge, nightMode, scale: S });

    const PALETTES = {
        classic_manila: {
            primary: '#E6B85C',
            inner: '#C9953B',
            metal: '#B8C4D0',
            plinth: '#262B34',
            paper: '#FFF8EB',
            glow: '#FF9E2C'
        },
        saas_cobalt: {
            primary: '#3B7CE6',
            inner: '#2759B0',
            metal: '#C8D3DF',
            plinth: '#202632',
            paper: '#F4F8FF',
            glow: '#00E5FF'
        },
        emerald_archive: {
            primary: '#3B9664',
            inner: '#2A7049',
            metal: '#D4A24C',
            plinth: '#222B28',
            paper: '#F6FBF8',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_manila;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const folderW = 0.84 * S;
    const folderH = 0.58 * S;
    const folderD = extrudeDepth * S;
    const plinthH = 0.14 * S;
    const cradleH = 0.12 * S;
    const spineY = plinthH + cradleH;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.50 * S,
        cradleH,
        spineY,
        folderW,
        folderH,
        folderD,
        tabH: 0.11 * S,
        backThick: 0.044 * S,
        frontH: folderH * 0.88,
        frontThick: 0.042 * S,
        folderY: spineY + folderH * 0.5,
        backZ: -folderD * 0.34,
        frontPivotZ: folderD * 0.24,
        docCount,
        hasOrbitBadge
    });

    const matFolder = makeMat('mat_folder_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.04, hdrClearcoat: 0.35, microKind: 'leather'
    });
    const matInner = makeMat('mat_folder_inner', 'secondary_trim', {
        color: pal.inner, roughness: 0.58, metalness: 0.02
    });
    const matMetal = makeMat('mat_folder_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_folder_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matPaper = makeMat('mat_folder_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.74, metalness: 0.0
    });
    const matGlow = makeMat('mat_folder_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_manila;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_folder_primary) matByName.mat_folder_primary.color.set(p.primary);
        if (matByName.mat_folder_inner) matByName.mat_folder_inner.color.set(p.inner);
        if (matByName.mat_folder_metal) matByName.mat_folder_metal.color.set(p.metal);
        if (matByName.mat_folder_plinth) matByName.mat_folder_plinth.color.set(p.plinth);
        if (matByName.mat_folder_paper) matByName.mat_folder_paper.color.set(p.paper);
        if (matByName.mat_folder_glow) {
            matByName.mat_folder_glow.color.set(g);
            setDayEmissive(matByName.mat_folder_glow, g, 0.30);
            setNightEmissive(matByName.mat_folder_glow, g, 1.45);
        }
    });

    // 1. Plinth, Feet, Spec Plaque & Cradle Risers
    const plinth = markNamedPart(makeMesh(
        'folder_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`folder_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'folder_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_folder_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DIR // 04', 40, h * 0.42, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(40, h * 0.70, w * 0.52, 14);
        ctx2d.beginPath();
        ctx2d.arc(w - 64, h * 0.50, 20, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('folder_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        const riser = makeMesh(
            `folder_cradle_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.085 * S, L.cradleH + 0.03 * S, 0.14 * S, 0.018 * S, 2, 2.5),
            matMetal
        );
        riser.position.set(sx * (L.folderW * 0.28), L.plinthH + L.cradleH * 0.5, 0);
        animGroup.add(riser);
    }
    const cradleBar = makeMesh(
        'folder_cradle_bar',
        makeRoundedBox(L.folderW * 0.64, 0.036 * S, 0.11 * S, 0.012 * S, 2, 2.5),
        matPlinth
    );
    cradleBar.position.set(0, L.spineY - 0.012 * S, 0);
    animGroup.add(cradleBar);

    // 2. Spine Gusset & Iconic Asymmetric Back Plate with Top-Left Index Tab
    const spineMesh = markNamedPart(makeMesh(
        'folder_spine',
        makeRoundedBox(L.folderW, 0.058 * S, L.folderD * 0.78, 0.022 * S, 3, 2.5),
        matInner
    ));
    spineMesh.position.set(0, L.spineY + 0.022 * S, -L.folderD * 0.05);
    animGroup.add(spineMesh);

    const hw = L.folderW * 0.5;
    const hh = L.folderH * 0.5;
    const backProfile = [
        [-hw, -hh],
        [hw, -hh],
        [hw, hh],
        [-hw * 0.04, hh],
        [-hw * 0.20, hh + L.tabH],
        [-hw, hh + L.tabH]
    ];
    const backGeo = makeBeveledExtrude(backProfile, L.backThick, 0.014 * S, {
        axis: 'z', cornerRadius: 0.028 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true
    });
    const backPlate = markNamedPart(makeMesh('folder_back_plate', backGeo, matFolder));
    backPlate.position.set(0, L.folderY, L.backZ);
    animGroup.add(backPlate);

    // Top-left index tab label strip + decal
    const tabLabelBezel = markNamedPart(makeMesh(
        'folder_tab_label_bezel',
        makeRoundedBox(L.folderW * 0.30, 0.064 * S, 0.018 * S, 0.008 * S, 2, 2.5),
        matPaper
    ));
    tabLabelBezel.position.set(-L.folderW * 0.30, L.folderY + hh + L.tabH * 0.44, L.backZ + L.backThick * 0.5 + 0.004 * S);
    animGroup.add(tabLabelBezel);

    const matTabDecal = makeCanvasDecal('mat_folder_tab_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFFDF7';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.inner;
        ctx2d.fillRect(0, 0, 26, h);
        ctx2d.fillStyle = '#252B36';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PROJECTS', 44, h * 0.52, w - 64);
    }, { width: 512, height: 128, transparent: false, roughness: 0.65 });
    mountSurfaceDecal('folder_tab_label_face', tabLabelBezel, matTabDecal, [L.folderW * 0.27, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear 3/4 detail: recessed archival pocket, structural ribs & 4 corner rivets
    const rearRecess = makeMesh(
        'folder_rear_recess',
        makeRecessedPanel(L.folderW * 0.68, L.folderH * 0.56, 0.032 * S, 0.032 * S, 0.018 * S, 0.006 * S),
        matInner
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.folderY - 0.01 * S, L.backZ - L.backThick * 0.5 - 0.004 * S);
    animGroup.add(rearRecess);

    for (const sx of [-1, 1]) {
        const rearRib = makeMesh(
            `folder_rear_rib_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.032 * S, L.folderH * 0.72, 0.022 * S, 0.008 * S, 2, 2.4),
            matMetal
        );
        rearRib.position.set(sx * (L.folderW * 0.40), L.folderY, L.backZ - L.backThick * 0.5 - 0.006 * S);
        animGroup.add(rearRib);
    }

    const rRiv = 0.014 * S;
    const rivetGeo = new THREE.SphereGeometry(rRiv, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const riv = makeMesh(`folder_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.folderW * 0.40), L.folderY + sy * (L.folderH * 0.30), L.backZ - L.backThick * 0.5 - 0.016 * S);
            animGroup.add(riv);
        }
    }

    // Side accordion gussets bridging back plate and front flap
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(
            `folder_gusset_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.028 * S, L.frontH * 0.82, L.folderD * 0.54, 0.008 * S, 2, 2.4),
            matInner
        );
        gusset.position.set(sx * (L.folderW * 0.475), L.spineY + L.frontH * 0.44, -L.folderD * 0.04);
        animGroup.add(gusset);
    }

    // 3. Staggered Document Stack + Sculpted Metal Paperclip (docCount structure knob)
    const docTilts = [-0.045, 0.032, -0.024, 0.040];
    for (let i = 0; i < L.docCount; i++) {
        const frac = L.docCount > 1 ? i / (L.docCount - 1) : 0.5;
        const docZ = L.backZ + L.backThick * 0.5 + (0.022 + frac * Math.max(0.04, L.folderD * 0.34)) * S;
        const docH = L.folderH * (0.90 + (L.docCount - 1 - i) * 0.035);
        const docW = L.folderW * (0.86 - i * 0.02);
        const docY = L.spineY + 0.038 * S + docH * 0.5;
        const docMesh = makeMesh(
            `folder_doc_${i + 1}`,
            makeRoundedBox(docW, docH, 0.014 * S, 0.006 * S, 2, 2.3),
            matPaper
        );
        docMesh.position.set((i - (L.docCount - 1) * 0.5) * 0.018 * S, docY, docZ);
        docMesh.rotation.z = docTilts[i % docTilts.length];
        animGroup.add(docMesh);

        if (i === L.docCount - 1) {
            const clipPts = [
                [0.012 * S, 0.038 * S, -0.012 * S],
                [0.012 * S, -0.042 * S, -0.012 * S],
                [-0.012 * S, -0.042 * S, -0.012 * S],
                [-0.012 * S, 0.052 * S, 0.0],
                [0.016 * S, 0.052 * S, 0.012 * S],
                [0.016 * S, -0.028 * S, 0.012 * S]
            ];
            const clipMesh = makeMesh(
                'folder_paperclip',
                makeTaperedTube(clipPts, 0.0055 * S, 18, 8, { profile: 'round' }),
                matMetal
            );
            clipMesh.position.set(docW * 0.32, docY + docH * 0.46, docZ);
            clipMesh.rotation.z = docTilts[i % docTilts.length];
            animGroup.add(clipMesh);
        }
    }

    // 4. Hinged Front Flap (Zeroed Pivot + Static Tilt Sink)
    const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, L.spineY + 0.026 * S, L.frontPivotZ], {
        role: 'hinge_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const flapOffset = makeOffsetGroup(flapPivot, 'flap_offset', [0.09, 0, 0]);

    const frontFlap = markNamedPart(makeMesh(
        'folder_front_flap',
        makeRoundedBox(L.folderW, L.frontH, L.frontThick, 0.026 * S, 3, 2.6),
        matFolder
    ));
    frontFlap.position.set(0, L.frontH * 0.5, 0);
    flapOffset.add(frontFlap);

    const frontRecess = makeMesh(
        'folder_front_recess',
        makeRecessedPanel(L.folderW * 0.80, L.frontH * 0.72, 0.032 * S, 0.032 * S, 0.018 * S, 0.007 * S),
        matInner
    );
    frontRecess.position.set(0, L.frontH * 0.48, L.frontThick * 0.5 - 0.004 * S);
    flapOffset.add(frontRecess);

    const frontCard = markNamedPart(makeMesh(
        'folder_front_card',
        makeRoundedBox(L.folderW * 0.56, L.frontH * 0.44, 0.018 * S, 0.010 * S, 2, 2.5),
        matPaper
    ));
    frontCard.position.set(0, L.frontH * 0.48, L.frontThick * 0.5 + 0.004 * S);
    flapOffset.add(frontCard);

    const matCardDecal = makeCanvasDecal('mat_folder_card_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFFDF8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(0, 0, w, 46);
        ctx2d.fillStyle = '#1E2430';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARCHIVE // Q4', 32, 108, w - 64);
        ctx2d.fillStyle = '#CBD3DE';
        ctx2d.fillRect(32, 152, w * 0.76, 16);
        ctx2d.fillRect(32, 186, w * 0.54, 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(32, 218, w * 0.34, 14);
    }, { width: 512, height: 256, transparent: false, roughness: 0.62 });
    mountSurfaceDecal('folder_front_card_face', frontCard, matCardDecal, [L.folderW * 0.52, L.frontH * 0.40], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: flapOffset
    });

    const frontClasp = makeMesh(
        'folder_front_clasp',
        makeRoundedBox(0.18 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.5),
        matMetal
    );
    frontClasp.position.set(0, L.frontH - 0.012 * S, 0.006 * S);
    flapOffset.add(frontClasp);

    for (const sx of [-1, 1]) {
        const cornerCap = makeMesh(
            `folder_corner_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.095 * S, 0.068 * S, L.frontThick + 0.016 * S, 0.014 * S, 2, 2.5),
            matMetal
        );
        cornerCap.position.set(sx * (L.folderW * 0.455), L.frontH - 0.032 * S, 0);
        flapOffset.add(cornerCap);

        const frontRiv = makeMesh(`folder_front_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
        frontRiv.position.set(sx * (L.folderW * 0.36), L.frontH * 0.14, L.frontThick * 0.5 + 0.008 * S);
        flapOffset.add(frontRiv);
    }
    rivetGeo.dispose();

    // 5. Floating Energy Core Emblem & Orbiting Status Ring
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.folderW * 0.44, L.folderY + L.folderH * 0.44, L.folderD * 0.28], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'folder_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.075 * S, 0))),
        matGlow,
        false
    );
    coreGem.userData.allowFloat = true;
    const coreBezelGeo = new THREE.TorusGeometry(0.096 * S, 0.014 * S, 8, 20);
    const coreBezel = makeMesh('folder_core_bezel', coreBezelGeo, matMetal);
    coreBezel.userData.allowFloat = true;
    corePivot.add(coreGem, coreBezel);
    coreBezelGeo.dispose();

    if (L.hasOrbitBadge) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.folderY + 0.02 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rOrbit = 0.54 * S;
        const ringGeo = new THREE.TorusGeometry(rOrbit, 0.016 * S, 8, 28);
        const orbitRing = makeMesh('folder_orbit_ring', ringGeo, matMetal);
        orbitRing.rotation.set(1.18, 0, -0.26);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const rNode = 0.032 * S;
        const nodeGeo = new THREE.SphereGeometry(rNode, 10, 8);
        for (const [idx, ang] of [0.35, 3.49].entries()) {
            const nodeMesh = makeMesh(`folder_orbit_node_${idx + 1}`, nodeGeo, matGlow, false);
            nodeMesh.position.set(Math.cos(ang) * rOrbit, Math.sin(ang) * rOrbit * 0.34, Math.sin(ang) * rOrbit * 0.90);
            nodeMesh.userData.allowFloat = true;
            ringPivot.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.folderY + L.folderH * 0.5 + L.tabH + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_folder_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}