// Asset: ui_folder_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'ui_folder_icon',
    name: '3D Folder Icon Showcase',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'folder', 'document', 'storage', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_classic', options: ['amber_classic', 'saas_cobalt', 'mint_cloud'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        sheetCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Amber Folder', values: { colorway: 'amber_classic', accentColor: '', extrudeDepth: 0.24, sheetCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Mint Desktop', values: { colorway: 'mint_cloud', accentColor: '', extrudeDepth: 0.18, sheetCount: 1, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cobalt Archive', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.32, sheetCount: 4, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Cloud Sync', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.26, sheetCount: 2, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Folio', values: { colorway: 'amber_classic', accentColor: '#FF9E2C', extrudeDepth: 0.28, sheetCount: 2, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_cloud_sync_icon', 'ui_document_stack_icon', 'ui_shield_lock_icon', 'ui_gear_settings_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_classic', 'saas_cobalt', 'mint_cloud'], 'amber_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.18, 0.32, 0.24);
    const sheetCount = clampInt(options.sheetCount, 1, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, sheetCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        amber_classic: {
            folder: '#F2B441',
            back: '#D48C28',
            metal: '#C8D2DC',
            plinth: '#262B36',
            paper: '#FFF8EB',
            tabAccent: '#E05A47',
            glow: '#FF9E2C'
        },
        saas_cobalt: {
            folder: '#3A7FF0',
            back: '#2257B8',
            metal: '#D4DCE6',
            plinth: '#1E2430',
            paper: '#F4F8FF',
            tabAccent: '#38BDF8',
            glow: '#00E5FF'
        },
        mint_cloud: {
            folder: '#39B882',
            back: '#23845B',
            metal: '#DCE6E2',
            plinth: '#242F33',
            paper: '#F5FBF8',
            tabAccent: '#F59E0B',
            glow: '#34D399'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseLiftY = hasPedestal ? 0.26 * S : 0.045 * S;
    const folderH = 0.62 * S;
    const tabH = 0.11 * S;
    const folderD = extrudeDepth * S;
    const backD = 0.056 * S;
    const frontD = 0.052 * S;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.52 * S,
        folderW: 0.88 * S,
        folderH,
        tabH,
        folderD,
        backD,
        frontD,
        baseLiftY,
        folderCenterY: baseLiftY + folderH * 0.5,
        folderTopY: baseLiftY + folderH + tabH,
        backZ: -folderD * 0.5 + backD * 0.5,
        frontHingeZ: folderD * 0.5 - frontD * 0.5,
        frontH: folderH * 0.80,
        rCore: 0.088 * S,
        rStud: 0.017 * S,
        rHinge: 0.022 * S
    });

    const matFolder = makeMat('mat_folder_front', 'primary_surface', {
        color: pal.folder, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16
    });
    const matBack = makeMat('mat_folder_back', 'secondary_trim', {
        color: pal.back, roughness: 0.52, metalness: 0.08
    });
    const matMetal = makeMat('mat_folder_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_folder_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matPaper = makeMat('mat_folder_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.82, metalness: 0.02
    });
    const matTabAccent = makeMat('mat_folder_tab_accent', 'cloth_accent', {
        color: pal.tabAccent, roughness: 0.44, metalness: 0.06
    });
    const matGlass = makeMat('mat_folder_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_folder_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_folder_front) matByName.mat_folder_front.color.set(p.folder);
        if (matByName.mat_folder_back) matByName.mat_folder_back.color.set(p.back);
        if (matByName.mat_folder_metal) matByName.mat_folder_metal.color.set(p.metal);
        if (matByName.mat_folder_plinth) matByName.mat_folder_plinth.color.set(p.plinth);
        if (matByName.mat_folder_paper) matByName.mat_folder_paper.color.set(p.paper);
        if (matByName.mat_folder_tab_accent) matByName.mat_folder_tab_accent.color.set(p.tabAccent);
        if (matByName.mat_folder_glow) {
            matByName.mat_folder_glow.color.set(g);
            setDayEmissive(matByName.mat_folder_glow, g, 0.32);
            setNightEmissive(matByName.mat_folder_glow, g, 1.45);
        }
    });

    // 1. Optional Showcase Pedestal & External Telemetry Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'folder_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.020 * S, 0);
        animGroup.add(plinth);

        const pFootGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`folder_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matMetal);
                pFoot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.36));
                animGroup.add(pFoot);
            }
        }
        pFootGeo.dispose();

        const postGeo = makeRoundedBox(0.095 * S, 0.14 * S, 0.16 * S, 0.018 * S, 2, roleProfile.smoothness);
        const collarGeo = makeRoundedBox(0.135 * S, 0.028 * S, 0.20 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            const px = sx * (L.folderW * 0.26);
            const post = makeMesh(`folder_stand_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matMetal);
            post.position.set(px, L.plinthH + 0.075 * S, 0);
            const collar = makeMesh(`folder_stand_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matBack);
            collar.position.set(px, L.plinthH + 0.026 * S, 0);
            animGroup.add(post, collar);
        }
        postGeo.dispose();
        collarGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'folder_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_folder_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(48, h * 0.5, 16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#F8FAFC';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('WORKSPACE / DOCS', 82, h * 0.52, w - 110);
            ctx2d.fillStyle = '#94A3B8';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText(`FILES: 0${sheetCount}  ·  SYNC READY`, 82, h * 0.80, w - 110);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('folder_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Folder Bottom Spine Bridge & Cushion Feet (Groundable even without pedestal)
    const spineBase = markNamedPart(makeMesh(
        'folder_spine_base',
        makeRoundedBox(L.folderW * 0.94, 0.056 * S, L.folderD * 0.96, 0.018 * S, 2, roleProfile.smoothness),
        matBack
    ));
    spineBase.position.set(0, L.baseLiftY + 0.022 * S, 0);
    animGroup.add(spineBase);

    const fFootGeo = makeRoundedBox(0.16 * S, 0.036 * S, L.folderD * 0.72, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const fFoot = makeMesh(`folder_base_foot_${sx > 0 ? 'l' : 'r'}`, fFootGeo, matPlinth);
        fFoot.position.set(sx * (L.folderW * 0.30), L.baseLiftY - 0.006 * S, 0);
        animGroup.add(fFoot);
    }
    fFootGeo.dispose();

    // 3. Back Plate with Classic Top-Left Tab (Beveled Extrude)
    const hw = L.folderW * 0.5;
    const hh = L.folderH * 0.5;
    const tabRightX = -hw + L.folderW * 0.42;
    const tabSlopeX = tabRightX + 0.075 * S;
    const backPts = [
        [-hw, -hh],
        [hw, -hh],
        [hw, hh],
        [tabSlopeX, hh],
        [tabRightX, hh + L.tabH],
        [-hw, hh + L.tabH]
    ];
    const backGeo = makeBeveledExtrude(backPts, L.backD, 0.014 * S, {
        cornerRadius: 0.042 * S, cornerSegments: 4, bevelSegments: 3
    });
    const backPlate = markNamedPart(makeMesh('folder_back_plate', backGeo, matBack));
    backPlate.position.set(0, L.folderCenterY, L.backZ);
    animGroup.add(backPlate);

    // Tab Metal Index Clip & Label Strip
    const tabCenterX = -hw + L.folderW * 0.21;
    const tabTopY = L.folderCenterY + hh + L.tabH;
    const tabClip = markNamedPart(makeMesh(
        'folder_tab_clip',
        makeRoundedBox(0.16 * S, 0.046 * S, L.backD + 0.016 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    tabClip.position.set(tabCenterX, tabTopY - 0.018 * S, L.backZ);
    animGroup.add(tabClip);

    const matTabDecal = makeCanvasDecal('mat_folder_tab_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(0, 0, 22, h);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillText('01 · MAIN', 38, h * 0.68, w - 52);
    }, { width: 256, height: 80, transparent: false });
    mountSurfaceDecal('folder_tab_label_face', tabClip, matTabDecal, [0.13 * S, 0.030 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Rear Structural Detail (BACK 3/4 Polish)
    const rearRecessD = 0.036 * S;
    const rearRecessDepth = 0.018 * S;
    const rearRecess = markNamedPart(makeMesh(
        'folder_rear_recess',
        makeRecessedPanel(L.folderW * 0.66, L.folderH * 0.56, rearRecessD, 0.038 * S, rearRecessDepth, 0.008 * S),
        matPlinth
    ));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.folderCenterY, L.backZ - L.backD * 0.5 - (rearRecessD * 0.5 - rearRecessDepth) - 0.008 * S);
    animGroup.add(rearRecess);

    const ribGeo = makeRoundedBox(L.folderW * 0.44, 0.026 * S, 0.024 * S, 0.006 * S, 2, roleProfile.smoothness);
    const rearRibZ = L.backZ - L.backD * 0.5 - 0.014 * S;
    const rearRibTop = makeMesh('folder_rear_rib_top', ribGeo, matMetal);
    rearRibTop.position.set(0, L.folderCenterY + 0.065 * S, rearRibZ);
    const rearRibBot = makeMesh('folder_rear_rib_bot', ribGeo, matMetal);
    rearRibBot.position.set(0, L.folderCenterY - 0.065 * S, rearRibZ);
    animGroup.add(rearRibTop, rearRibBot);
    ribGeo.dispose();

    const rearBadge = makeMesh(
        'folder_rear_badge_bezel',
        makeRoundedBox(0.24 * S, 0.064 * S, 0.026 * S, 0.008 * S, 2, roleProfile.smoothness),
        matMetal
    );
    rearBadge.position.set(0, L.folderCenterY, rearRibZ - 0.004 * S);
    animGroup.add(rearBadge);

    const matRearDecal = makeCanvasDecal('mat_folder_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#CBD5E1';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('OPENPOLY · V1.0', 24, h * 0.65, w - 48);
    }, { width: 320, height: 96, transparent: false });
    mountSurfaceDecal('folder_rear_spec_face', rearBadge, matRearDecal, [0.20 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side Clasp Rails & Bottom Hinge Knuckles
    const sideRailGeo = makeRoundedBox(0.036 * S, L.folderH * 0.52, L.folderD * 0.58, 0.010 * S, 2, roleProfile.smoothness);
    const hingeGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.14 * S, 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`folder_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetal);
        rail.position.set(sx * (hw + 0.008 * S), L.folderCenterY - 0.03 * S, 0);
        const hinge = makeMesh(`folder_spine_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
        hinge.position.set(sx * (L.folderW * 0.30), L.baseLiftY + 0.024 * S, L.frontHingeZ - 0.012 * S);
        animGroup.add(rail, hinge);
    }
    sideRailGeo.dispose();
    hingeGeo.dispose();

    // 5. Inner Protruding Document Sheets (1..4)
    const cavityDepth = Math.max(0.04 * S, L.folderD - L.backD - L.frontD - 0.02 * S);
    const sheetThick = Math.min(0.024 * S, (cavityDepth / Math.max(sheetCount, 1)) * 0.72);
    for (let i = 0; i < sheetCount; i++) {
        const frac = sheetCount === 1 ? 0.5 : i / (sheetCount - 1);
        const sz = L.backZ + L.backD * 0.5 + 0.018 * S + frac * (cavityDepth - 0.024 * S);
        const sW = L.folderW * (0.84 - i * 0.025);
        const sH = L.folderH * (0.95 - i * 0.032);
        const sY = L.baseLiftY + 0.045 * S + sH * 0.5 + (sheetCount - 1 - i) * 0.014 * S;
        const sX = (i % 2 === 0 ? 1 : -1) * (0.014 * S * i);
        const tiltZ = (i % 2 === 0 ? -1 : 1) * (0.018 + i * 0.010);

        const sheet = makeMesh(
            `folder_sheet_${i}`,
            makeRoundedBox(sW, sH, sheetThick, 0.008 * S, 2, 2.3),
            matPaper
        );
        sheet.position.set(sX, sY, sz);
        sheet.rotation.z = tiltZ;
        animGroup.add(sheet);

        const tabStrip = makeMesh(
            `folder_sheet_tab_${i}`,
            makeRoundedBox(0.12 * S, 0.036 * S, sheetThick + 0.006 * S, 0.006 * S, 2, 2.3),
            i % 2 === 0 ? matTabAccent : matMetal
        );
        tabStrip.position.set(sX + (0.14 - i * 0.09) * S, sY + sH * 0.5 + 0.004 * S, sz);
        tabStrip.rotation.z = tiltZ;
        animGroup.add(tabStrip);

        if (i === sheetCount - 1) {
            const matDocHeader = makeCanvasDecal('mat_folder_doc_header', (ctx2d, w, h) => {
                ctx2d.fillStyle = pal.paper;
                ctx2d.fillRect(0, 0, w, h);
                ctx2d.fillStyle = pal.tabAccent;
                ctx2d.fillRect(24, 24, w * 0.34, 22);
                ctx2d.fillStyle = '#334155';
                ctx2d.fillRect(24, 62, w * 0.72, 14);
                ctx2d.fillStyle = '#94A3B8';
                ctx2d.fillRect(24, 88, w * 0.56, 12);
                ctx2d.fillRect(24, 112, w * 0.64, 12);
            }, { width: 384, height: 144, transparent: false });
            mountSurfaceDecal('folder_sheet_header_face', sheet, matDocHeader, [sW * 0.80, 0.14 * S], {
                face: '+z', offsetUV: [0, sH * 0.30], surfaceOffset: 0.0045 * S, parent: animGroup
            });
        }
    }

    // 6. Articulated Front Cover Flap (Zeroed Pivot + Sunk Open-Pocket Tilt)
    const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, L.baseLiftY + 0.024 * S, L.frontHingeZ], {
        role: 'hinge_flap', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 38] }
    }));
    const flapOffset = makeOffsetGroup(flapPivot, 'flap_tilt_offset', { rot: [0.085, 0, 0], pos: [0, 0, 0] });

    const frontCenterY = L.frontH * 0.5;
    const frontCover = markNamedPart(makeMesh(
        'folder_front_cover',
        makeRoundedBox(L.folderW, L.frontH, L.frontD, 0.044 * S, 3, roleProfile.smoothness),
        matFolder
    ));
    frontCover.position.set(0, frontCenterY, 0);
    flapOffset.add(frontCover);

    const lipTrim = makeMesh(
        'folder_front_lip_trim',
        makeRoundedBox(L.folderW * 0.86, 0.032 * S, L.frontD + 0.014 * S, 0.010 * S, 2, roleProfile.smoothness),
        matMetal
    );
    lipTrim.position.set(0, L.frontH - 0.008 * S, 0);
    flapOffset.add(lipTrim);

    // Front Recessed Emblem Bay (Mathematically Proud of Front Face)
    const frontRecessD = 0.036 * S;
    const frontRecessDepth = 0.018 * S;
    const frontRecess = markNamedPart(makeMesh(
        'folder_front_recess',
        makeRecessedPanel(L.folderW * 0.52, L.frontH * 0.50, frontRecessD, 0.032 * S, frontRecessDepth, 0.008 * S),
        matPlinth
    ));
    frontRecess.position.set(0, frontCenterY + 0.018 * S, L.frontD * 0.5 + (frontRecessD * 0.5 - frontRecessDepth) + 0.008 * S);
    flapOffset.add(frontRecess);

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`folder_front_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(
                sx * (L.folderW * 0.40),
                frontCenterY + sy * (L.frontH * 0.36),
                L.frontD * 0.5 + 0.004 * S
            );
            flapOffset.add(stud);
        }
    }
    studGeo.dispose();

    // Front Status Strip & Localized LED Dot
    const statusPlate = makeMesh(
        'folder_front_badge_plate',
        makeRoundedBox(0.32 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, roleProfile.smoothness),
        matMetal
    );
    statusPlate.position.set(0, 0.068 * S, L.frontD * 0.5 + 0.008 * S);
    flapOffset.add(statusPlate);

    const matStatusDecal = makeCanvasDecal('mat_folder_status_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(16, h * 0.30, w * 0.52, h * 0.40);
        ctx2d.fillStyle = '#334155';
        ctx2d.fillRect(16 + w * 0.56, h * 0.30, w * 0.32, h * 0.40);
    }, {
        width: 256, height: 64, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('folder_front_status_face', statusPlate, matStatusDecal, [0.27 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: flapOffset
    });

    const ledDot = makeMesh('folder_led_dot', new THREE.SphereGeometry(0.015 * S, 8, 6), matGlow, false);
    ledDot.position.set(L.folderW * 0.33, L.frontH - 0.065 * S, L.frontD * 0.5 + 0.006 * S);
    flapOffset.add(ledDot);

    // 7. Orbiting Energy Core Emblem inside Front Bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', flapOffset, [0, frontCenterY + 0.018 * S, L.frontD * 0.5 + 0.042 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'folder_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matGlow,
        false
    );
    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.015 * S, 8, 20);
    const coreRing = makeMesh('folder_core_ring', coreRingGeo, matGlass, false);
    coreRing.rotation.set(0.32, 0.20, 0);
    corePivot.add(coreGem, coreRing);
    coreRingGeo.dispose();

    // 8. Standard Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.folderTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_folder_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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