// Asset: optical_illusion_corner | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Blueprint: L-shaped forced-perspective museum gallery corner with op-art checker surfaces,
// 3D impossible centerpiece (Penrose cube / Escher stairs / Ames frames), track lights & viewing stand.

export const meta = {
    id: 'optical_illusion_corner',
    name: 'Optical Illusion Corner',
    pack: 'museum_gallery',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['museum_exhibit', 'photo_spot', 'surface_placement'],
    sceneTags: ['museum', 'gallery', 'optical_illusion', 'exhibit', 'corner', 'op_art', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_monochrome', options: ['royal_monochrome', 'gallery_crimson', 'cyber_op_art'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cornerSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.20, step: 0.10 },
        illusionStyle: { type: 'select', group: 'structure', default: 'penrose_cube', options: ['penrose_cube', 'escher_stairs', 'ames_frame'] },
        hasViewingStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Penrose Gallery Corner', values: { colorway: 'royal_monochrome', accentColor: '', cornerSpan: 1.80, illusionStyle: 'penrose_cube', hasViewingStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ames Exhibit', values: { colorway: 'gallery_crimson', accentColor: '', cornerSpan: 1.50, illusionStyle: 'ames_frame', hasViewingStand: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Escher Stair Corner', values: { colorway: 'royal_monochrome', accentColor: '#D4A24C', cornerSpan: 2.20, illusionStyle: 'escher_stairs', hasViewingStand: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Neon Op-Art', values: { colorway: 'cyber_op_art', accentColor: '#00E5FF', cornerSpan: 1.90, illusionStyle: 'penrose_cube', hasViewingStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Escher Alcove', values: { colorway: 'gallery_crimson', accentColor: '#FF9E2C', cornerSpan: 1.80, illusionStyle: 'escher_stairs', hasViewingStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['museum_vitrine_case', 'gallery_velvet_stanchion', 'kinetic_pendulum_sculpture', 'curator_info_lectern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_monochrome', 'gallery_crimson', 'cyber_op_art'], 'royal_monochrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cornerSpan = clamp(options.cornerSpan, 1.50, 2.20, 1.80);
    const illusionStyle = pick(options.illusionStyle, ['penrose_cube', 'escher_stairs', 'ames_frame'], 'penrose_cube');
    const hasViewingStand = options.hasViewingStand !== undefined ? Boolean(options.hasViewingStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cornerSpan, illusionStyle, hasViewingStand, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_monochrome: {
            wood: '#5C3A24', wall: '#EAE4D8', trim: '#2B2F38', brass: '#D4A24C',
            light: '#F6F2EA', dark: '#1F232B', velvet: '#8C2332', glow: '#FFD480'
        },
        gallery_crimson: {
            wood: '#4A2B1D', wall: '#F2E7DC', trim: '#3A2328', brass: '#D9A74A',
            light: '#FFF5EB', dark: '#8A1F2D', velvet: '#A62639', glow: '#FF9E2C'
        },
        cyber_op_art: {
            wood: '#2B313D', wall: '#D6E0EB', trim: '#1C222E', brass: '#B8C4D0',
            light: '#EEF5FB', dark: '#181E2B', velvet: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_monochrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const span = cornerSpan * S;
    const halfSpan = span * 0.5;
    const wallT = 0.14 * S;
    const wallH = clamp(cornerSpan * 0.96, 1.48, 2.10, 1.72) * S;
    const plinthH = 0.14 * S;
    const inlayH = 0.014 * S;
    const floorTopY = plinthH + inlayH;
    const innerSpan = span - wallT;
    const innerOrigin = -halfSpan + wallT;
    const innerCenter = innerOrigin + innerSpan * 0.5;

    const L = strictLayout({
        S, span, halfSpan, wallT, wallH, plinthH, inlayH, floorTopY,
        innerSpan, innerOrigin, innerCenter,
        corniceH: 0.08 * S,
        baseboardH: 0.075 * S,
        pedestalW: 0.44 * S,
        pedestalH: 0.34 * S,
        rSpotCan: 0.042 * S,
        rLens: 0.032 * S,
        rStandBase: 0.11 * S,
        rPhotoDisc: 0.14 * S,
        rViewRing: 0.085 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const matWood = makeMat('mat_gallery_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWall = makeMat('mat_gallery_wall', 'primary_surface', { color: pal.wall, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matTrim = makeMat('mat_gallery_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.05 });
    const matBrass = makeMat('mat_gallery_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIllusionLight = makeMat('mat_illusion_light', 'primary_surface', { color: pal.light, roughness: 0.44, metalness: 0.04 });
    const matIllusionDark = makeMat('mat_illusion_dark', 'secondary_trim', { color: pal.dark, roughness: 0.48, metalness: 0.06 });
    const matVelvet = makeMat('mat_gallery_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_viewer_glass', 'glass_clear', {
        color: '#9EE0FF', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gallery_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalFloor = makeCanvasDecal('decal_op_floor', (ctx, w, h) => {
        ctx.fillStyle = pal.light;
        ctx.fillRect(0, 0, w, h);
        const cells = 10;
        const cx = 0.08 * w, cy = 0.08 * h;
        for (let iy = 0; iy < cells; iy++) {
            for (let ix = 0; ix < cells; ix++) {
                const u0 = ix / cells, u1 = (ix + 1) / cells;
                const v0 = iy / cells, v1 = (iy + 1) / cells;
                const warp = (u, v) => {
                    const p = Math.pow(u, 1.28);
                    const q = Math.pow(v, 1.28);
                    return [p * w, q * h];
                };
                if ((ix + iy) % 2 === 0) {
                    ctx.fillStyle = pal.dark;
                    const p00 = warp(u0, v0), p10 = warp(u1, v0), p11 = warp(u1, v1), p01 = warp(u0, v1);
                    ctx.beginPath();
                    ctx.moveTo(p00[0], p00[1]); ctx.lineTo(p10[0], p10[1]);
                    ctx.lineTo(p11[0], p11[1]); ctx.lineTo(p01[0], p01[1]);
                    ctx.closePath(); ctx.fill();
                }
            }
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 3;
        for (let r = 1; r <= 3; r++) {
            ctx.beginPath();
            ctx.arc(cx, cy, r * w * 0.14, 0, Math.PI * 0.5);
            ctx.stroke();
        }
    }, { size: 512, roughness: 0.46, transparent: false });

    const decalWallBack = makeCanvasDecal('decal_op_wall_back', (ctx, w, h) => {
        ctx.fillStyle = pal.light;
        ctx.fillRect(0, 0, w, h);
        const cols = 10, rows = 8;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if ((r + c) % 2 === 0) {
                    const x0 = (c / cols) * w, x1 = ((c + 1) / cols) * w;
                    const t0 = c / cols, t1 = (c + 1) / cols;
                    const yTop0 = (0.04 + 0.14 * t0) * h, yBot0 = (0.98 - 0.10 * t0) * h;
                    const yTop1 = (0.04 + 0.14 * t1) * h, yBot1 = (0.98 - 0.10 * t1) * h;
                    const ya0 = yTop0 + (r / rows) * (yBot0 - yTop0);
                    const yb0 = yTop0 + ((r + 1) / rows) * (yBot0 - yTop0);
                    const ya1 = yTop1 + (r / rows) * (yBot1 - yTop1);
                    const yb1 = yTop1 + ((r + 1) / rows) * (yBot1 - yTop1);
                    ctx.fillStyle = pal.dark;
                    ctx.beginPath();
                    ctx.moveTo(x0, ya0); ctx.lineTo(x1, ya1); ctx.lineTo(x1, yb1); ctx.lineTo(x0, yb0);
                    ctx.closePath(); ctx.fill();
                }
            }
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
    }, { size: 512, roughness: 0.52, transparent: false });

    const decalWallLeft = makeCanvasDecal('decal_op_wall_left', (ctx, w, h) => {
        ctx.fillStyle = pal.light;
        ctx.fillRect(0, 0, w, h);
        const bands = 14;
        for (let i = 0; i < bands; i++) {
            if (i % 2 === 0) {
                const y0 = (i / bands) * h, y1 = ((i + 0.55) / bands) * h;
                ctx.fillStyle = pal.dark;
                ctx.beginPath();
                ctx.moveTo(0, y0);
                ctx.bezierCurveTo(w * 0.35, y0 + 28 * Math.sin(i * 0.7), w * 0.65, y0 - 28 * Math.sin(i * 0.7), w, y0);
                ctx.lineTo(w, y1);
                ctx.bezierCurveTo(w * 0.65, y1 - 28 * Math.sin(i * 0.7), w * 0.35, y1 + 28 * Math.sin(i * 0.7), 0, y1);
                ctx.closePath(); ctx.fill();
            }
        }
        ctx.fillStyle = pal.velvet;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx.fill();
        for (let k = 4; k >= 1; k--) {
            ctx.fillStyle = k % 2 === 0 ? pal.light : pal.dark;
            ctx.beginPath();
            ctx.arc(w * 0.5 + (4 - k) * 6, h * 0.5, w * 0.045 * k, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
    }, { size: 512, roughness: 0.52, transparent: false });

    const decalPlaque = makeCanvasDecal('decal_museum_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E1C1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OPTICAL ILLUSION CORNER', w * 0.5, h * 0.36, w - 56);
        ctx.fillStyle = '#F5EFE6';
        ctx.font = '22px sans-serif';
        ctx.fillText('FORCED PERSPECTIVE · EXHIBIT 04', w * 0.5, h * 0.58, w - 56);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ALIGN VIEWFINDER FOR 3D EFFECT', w * 0.5, h * 0.78, w - 56);
    }, { width: 512, height: 256, roughness: 0.34, transparent: false });

    const decalPhotoSpot = makeCanvasDecal('decal_photo_spot', (ctx, w, h) => {
        ctx.fillStyle = pal.dark;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('STAND', w * 0.5, h * 0.44, w * 0.65);
        ctx.fillText('HERE', w * 0.5, h * 0.64, w * 0.65);
    }, { size: 256, roughness: 0.36, clipCircle: true });

    const decalRearSpec = makeCanvasDecal('decal_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#252932';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EAE4D8';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('GALLERY RIG · UNIT 04B', w * 0.5, h * 0.42, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '22px monospace';
        ctx.fillText('24V TRACK BUS · INSPECTION OK', w * 0.5, h * 0.72, w - 44);
    }, { width: 512, height: 192, roughness: 0.38, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_monochrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gallery_wood) matByName.mat_gallery_wood.color.set(p.wood);
        if (matByName.mat_gallery_wall) matByName.mat_gallery_wall.color.set(p.wall);
        if (matByName.mat_gallery_trim) matByName.mat_gallery_trim.color.set(p.trim);
        if (matByName.mat_gallery_brass) matByName.mat_gallery_brass.color.set(p.brass);
        if (matByName.mat_illusion_light) matByName.mat_illusion_light.color.set(p.light);
        if (matByName.mat_illusion_dark) matByName.mat_illusion_dark.color.set(p.dark);
        if (matByName.mat_gallery_velvet) matByName.mat_gallery_velvet.color.set(p.velvet);
        if (matByName.mat_gallery_glow) {
            matByName.mat_gallery_glow.color.set(g);
            setDayEmissive(matByName.mat_gallery_glow, g, 0.22);
            setNightEmissive(matByName.mat_gallery_glow, g, 1.45);
        }
    });

    // 1. Primary Gallery Plinth & Floor Inlay
    const plinthMesh = markNamedPart(makeMesh('exhibit_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.span, L.plinthH, L.span, 0.018 * S, 2, smooth)), matWood));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const floorInlay = markNamedPart(makeMesh('exhibit_floor_inlay',
        makeRoundedBox(L.innerSpan - 0.04 * S, L.inlayH, L.innerSpan - 0.04 * S, 0.005 * S, 1, 2.5), matIllusionLight));
    floorInlay.position.set(L.innerCenter, L.plinthH + L.inlayH * 0.5, L.innerCenter);
    animGroup.add(floorInlay);

    mountSurfaceDecal('floor_op_art_decal', floorInlay, decalFloor,
        [L.innerSpan - 0.09 * S, L.innerSpan - 0.09 * S], { face: '+y', surfaceOffset: 0.0045 });

    // Front brass kick-strips along +Z and +X plinth edges
    const frontKickZ = makeMesh('plinth_kick_front_z',
        bakeConvexEdgeHighlight(makeRoundedBox(L.span - 0.08 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matBrass);
    frontKickZ.position.set(0, 0.032 * S, L.halfSpan + 0.006 * S);
    const frontKickX = makeMesh('plinth_kick_front_x',
        bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, L.span - 0.08 * S, 0.005 * S, 1, 2.5)), matBrass);
    frontKickX.position.set(L.halfSpan + 0.006 * S, 0.032 * S, 0);
    animGroup.add(frontKickZ, frontKickX);

    // 2. L-Shaped Gallery Walls (Back -Z & Left -X, zero corner Z-fighting)
    const wallYCenter = L.plinthH - 0.015 * S + L.wallH * 0.5;
    const wallTopY = L.plinthH - 0.015 * S + L.wallH;

    const wallBack = markNamedPart(makeMesh('gallery_wall_back',
        makeRoundedBox(L.span, L.wallH, L.wallT, 0.012 * S, 2, smooth), matWall));
    wallBack.position.set(0, wallYCenter, -L.halfSpan + L.wallT * 0.5);
    animGroup.add(wallBack);

    const wallLeft = markNamedPart(makeMesh('gallery_wall_left',
        makeRoundedBox(L.wallT, L.wallH, L.innerSpan, 0.012 * S, 2, smooth), matWall));
    wallLeft.position.set(-L.halfSpan + L.wallT * 0.5, wallYCenter, L.innerCenter);
    animGroup.add(wallLeft);

    mountSurfaceDecal('wall_back_op_decal', wallBack, decalWallBack,
        [L.innerSpan - 0.14 * S, L.wallH - 0.24 * S],
        { face: '+z', surfaceOffset: 0.0045, offsetUV: [L.wallT * 0.5, 0.02 * S] });

    mountSurfaceDecal('wall_left_op_decal', wallLeft, decalWallLeft,
        [L.innerSpan - 0.14 * S, L.wallH - 0.24 * S],
        { face: '+x', surfaceOffset: 0.0045, offsetUV: [0, 0.02 * S] });

    // Corner pilaster & end-cap pilasters (stepped wider by 0.024*S to avoid coplanar overlap)
    const pilasterW = L.wallT + 0.024 * S;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, L.wallH + 0.02 * S, pilasterW, 0.012 * S, 2, smooth));
    const pilasterCoords = [
        ['pilaster_corner', -L.halfSpan + L.wallT * 0.5, -L.halfSpan + L.wallT * 0.5],
        ['pilaster_end_right', L.halfSpan - L.wallT * 0.5, -L.halfSpan + L.wallT * 0.5],
        ['pilaster_end_front', -L.halfSpan + L.wallT * 0.5, L.halfSpan - L.wallT * 0.5]
    ];
    for (const [pName, px, pz] of pilasterCoords) {
        const pil = markNamedPart(makeMesh(pName, pilasterGeo, matTrim));
        pil.position.set(px, wallYCenter + 0.005 * S, pz);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    // Inner baseboards along both walls
    const baseBack = makeMesh('baseboard_back',
        makeRoundedBox(L.innerSpan - 0.03 * S, L.baseboardH, 0.026 * S, 0.006 * S, 1, 2.5), matWood);
    baseBack.position.set(L.innerCenter, L.floorTopY + L.baseboardH * 0.5 - 0.004 * S, L.innerOrigin + 0.012 * S);
    const baseLeft = makeMesh('baseboard_left',
        makeRoundedBox(0.026 * S, L.baseboardH, L.innerSpan - 0.056 * S, 0.006 * S, 1, 2.5), matWood);
    baseLeft.position.set(L.innerOrigin + 0.012 * S, L.floorTopY + L.baseboardH * 0.5 - 0.004 * S, L.innerCenter + 0.013 * S);
    animGroup.add(baseBack, baseLeft);

    // Top L-shaped gallery cornice caps
    const corniceBack = markNamedPart(makeMesh('cornice_cap_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.span + 0.04 * S, L.corniceH, L.wallT + 0.048 * S, 0.014 * S, 2, smooth)), matWood));
    corniceBack.position.set(0, wallTopY + L.corniceH * 0.5 - 0.008 * S, -L.halfSpan + L.wallT * 0.5);
    const corniceLeft = markNamedPart(makeMesh('cornice_cap_left',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.048 * S, L.corniceH, L.innerSpan + 0.016 * S, 0.014 * S, 2, smooth)), matWood));
    corniceLeft.position.set(-L.halfSpan + L.wallT * 0.5, wallTopY + L.corniceH * 0.5 - 0.008 * S, L.innerCenter + 0.012 * S);
    animGroup.add(corniceBack, corniceLeft);

    // 3. Back-3/4 Architectural Detail (Recessed Wainscoting Bays, Conduit, Rear Spec Plate)
    const bayW = (L.span - 0.36 * S) * 0.5;
    const bayH = L.wallH * 0.72;
    for (let i = 0; i < 2; i++) {
        const bx = -L.halfSpan + 0.18 * S + bayW * 0.5 + i * (bayW + 0.04 * S);
        const rearBayZ = makeMesh(`rear_wainscot_z_${i}`,
            makeRecessedPanel(bayW - 0.04 * S, bayH, 0.036 * S, 0.032 * S, 0.018 * S, 0.006 * S), matWall);
        rearBayZ.rotation.y = Math.PI;
        rearBayZ.position.set(bx, wallYCenter - 0.04 * S, -L.halfSpan - 0.008 * S);
        animGroup.add(rearBayZ);

        const bz = -L.halfSpan + 0.22 * S + bayW * 0.5 + i * (bayW * 0.92);
        const rearBayX = makeMesh(`rear_wainscot_x_${i}`,
            makeRecessedPanel(bayW * 0.86, bayH, 0.036 * S, 0.032 * S, 0.018 * S, 0.006 * S), matWall);
        rearBayX.rotation.y = -Math.PI * 0.5;
        rearBayX.position.set(-L.halfSpan - 0.008 * S, wallYCenter - 0.04 * S, bz);
        animGroup.add(rearBayX);
    }

    const rearBox = makeMesh('rear_power_box',
        makeRoundedBox(0.18 * S, 0.22 * S, 0.06 * S, 0.008 * S, 1, 2.5), matTrim);
    rearBox.position.set(L.halfSpan * 0.38, L.plinthH + 0.42 * S, -L.halfSpan - 0.025 * S);
    animGroup.add(rearBox);
    makeStrutBetween('rear_conduit_pipe',
        [L.halfSpan * 0.38, L.plinthH + 0.52 * S, -L.halfSpan - 0.022 * S],
        [L.halfSpan * 0.38, wallTopY, -L.halfSpan - 0.022 * S],
        0.014 * S, matBrass, { parent: animGroup, embed: 0.01 * S });

    const rearSpecBoard = makeMesh('rear_spec_plate',
        makeRoundedBox(0.32 * S, 0.12 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
    rearSpecBoard.position.set(-L.halfSpan * 0.25, L.plinthH + 0.88 * S, -L.halfSpan - 0.016 * S);
    animGroup.add(rearSpecBoard);
    mountSurfaceDecal('rear_spec_decal', rearSpecBoard, decalRearSpec, [0.29 * S, 0.10 * S],
        { face: '-z', surfaceOffset: 0.0045 });

    // 4. Overhead Gallery Track-Lighting Rail & 3 Articulated Spotlights
    const trackY = wallTopY + L.corniceH + 0.055 * S;
    const trackZ = -L.halfSpan + L.wallT + 0.18 * S;
    const trackX = -L.halfSpan + L.wallT + 0.18 * S;

    makeStrutBetween('track_rail_back',
        [trackX, trackY, trackZ], [L.halfSpan - 0.16 * S, trackY, trackZ],
        0.016 * S, matTrim, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('track_rail_left',
        [trackX, trackY, trackZ], [trackX, trackY, L.halfSpan - 0.16 * S],
        0.016 * S, matTrim, { parent: animGroup, embed: 0.012 * S });

    const bracketPairs = [
        [[trackX, wallTopY + L.corniceH * 0.4, -L.halfSpan + L.wallT * 0.5], [trackX, trackY, trackZ]],
        [[L.halfSpan - 0.22 * S, wallTopY + L.corniceH * 0.4, -L.halfSpan + L.wallT * 0.5], [L.halfSpan - 0.22 * S, trackY, trackZ]],
        [[-L.halfSpan + L.wallT * 0.5, wallTopY + L.corniceH * 0.4, L.halfSpan - 0.22 * S], [trackX, trackY, L.halfSpan - 0.22 * S]]
    ];
    for (let i = 0; i < bracketPairs.length; i++) {
        makeStrutBetween(`track_cantilever_${i}`, bracketPairs[i][0], bracketPairs[i][1], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    }

    const spotGeo = makeLatheProfile([
        [0, 0], [L.rSpotCan * 0.72, 0], [L.rSpotCan, 0.03 * S], [L.rSpotCan * 0.96, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const lensGeo = makeLatheProfile([[0, 0], [L.rLens, 0], [L.rLens, 0.012 * S], [0, 0.012 * S]], 10);
    const spotDefs = [
        { pos: [L.innerCenter - 0.18 * S, trackY - 0.06 * S, trackZ], rot: [0.55, 0.18, 0] },
        { pos: [L.innerCenter + 0.34 * S, trackY - 0.06 * S, trackZ], rot: [0.52, -0.35, 0] },
        { pos: [trackX, trackY - 0.06 * S, L.innerCenter + 0.22 * S], rot: [0.52, 1.18, 0] }
    ];
    for (let i = 0; i < spotDefs.length; i++) {
        const sp = spotDefs[i];
        const sGrp = makeGroup(`gallery_spotlight_${i}`);
        sGrp.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        const stem = makeMesh(`spot_stem_${i}`, makeRoundedBox(0.018 * S, 0.065 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        stem.position.set(0, 0.032 * S, 0);
        const headGrp = makeGroup(`spot_head_${i}`);
        headGrp.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        const can = markNamedPart(makeMesh(`spot_can_${i}`, spotGeo, matTrim));
        can.rotation.x = Math.PI * 0.5;
        can.position.set(0, 0, -0.04 * S);
        const bulb = makeMesh(`spot_bulb_${i}`, lensGeo, matGlow, false);
        bulb.rotation.x = Math.PI * 0.5;
        bulb.position.set(0, 0, 0.068 * S);
        headGrp.add(can, bulb);
        sGrp.add(stem, headGrp);
        animGroup.add(sGrp);
    }
    spotGeo.dispose();
    lensGeo.dispose();

    // 5. Centerpiece 3D Optical Illusion Assembly (Driven by illusionStyle)
    const centerpieceGrp = makeGroup('illusion_centerpiece_group');
    animGroup.add(centerpieceGrp);
    const cx = L.innerOrigin + L.innerSpan * 0.34;
    const cz = L.innerOrigin + L.innerSpan * 0.34;

    if (illusionStyle === 'penrose_cube') {
        const ped = markNamedPart(makeMesh('illusion_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.016 * S, 2, smooth)), matTrim));
        ped.position.set(cx, L.floorTopY + L.pedestalH * 0.5 - 0.008 * S, cz);
        const pedVelvet = makeMesh('illusion_pedestal_top',
            makeRoundedBox(L.pedestalW - 0.05 * S, 0.018 * S, L.pedestalW - 0.05 * S, 0.006 * S, 1, 2.5), matVelvet);
        pedVelvet.position.set(cx, L.floorTopY + L.pedestalH, cz);
        const pedGlowRing = makeMesh('illusion_pedestal_reticle',
            makeRoundedBox(L.pedestalW - 0.09 * S, 0.010 * S, L.pedestalW - 0.09 * S, 0.004 * S, 1, 2.5), matGlow, false);
        pedGlowRing.position.set(cx, L.floorTopY + L.pedestalH + 0.011 * S, cz);
        centerpieceGrp.add(ped, pedVelvet, pedGlowRing);

        // 3D Impossible Penrose / Corner Cube Frame perched on corner vertex
        const cubeSize = 0.50 * S;
        const beamT = 0.072 * S;
        const cubeBaseY = L.floorTopY + L.pedestalH + 0.02 * S;
        const cubeGrp = makeGroup('penrose_cube_sculpture');
        cubeGrp.position.set(cx, cubeBaseY + cubeSize * 0.58, cz);
        cubeGrp.rotation.set(0.18, Math.PI * 0.25, 0.14);
        centerpieceGrp.add(cubeGrp);

        // Support brass pin embedding cube into pedestal
        makeStrutBetween('penrose_support_stem',
            [cx, L.floorTopY + L.pedestalH, cz],
            [cx, cubeBaseY + cubeSize * 0.22, cz],
            0.022 * S, matBrass, { parent: centerpieceGrp, embed: 0.015 * S });

        const hs = cubeSize * 0.5;
        const edges = [
            [[-hs, -hs, -hs], [hs, -hs, -hs], matIllusionLight],
            [[hs, -hs, -hs], [hs, hs, -hs], matIllusionDark],
            [[hs, hs, -hs], [-hs, hs, -hs], matIllusionLight],
            [[-hs, hs, -hs], [-hs, -hs, -hs], matIllusionDark],
            [[-hs, -hs, hs], [hs, -hs, hs], matIllusionDark],
            [[hs, -hs, hs], [hs, hs, hs], matIllusionLight],
            [[-hs, hs, hs], [-hs, -hs, hs], matIllusionLight],
            [[-hs, -hs, -hs], [-hs, -hs, hs], matIllusionLight],
            [[hs, -hs, -hs], [hs, -hs, hs], matIllusionDark],
            [[-hs, hs, -hs], [-hs, hs, hs], matIllusionDark],
            [[hs, hs, -hs], [hs * 0.32, hs, hs], matBrass]
        ];
        for (let i = 0; i < edges.length; i++) {
            const [pA, pB, eMat] = edges[i];
            const dx = pB[0] - pA[0], dy = pB[1] - pA[1], dz = pB[2] - pA[2];
            const len = Math.hypot(dx, dy, dz) + beamT * 0.65;
            const beam = markNamedPart(makeMesh(`penrose_beam_${i}`,
                bakeConvexEdgeHighlight(makeRoundedBox(beamT, len, beamT, 0.010 * S, 1, 2.5)), eMat));
            beam.position.set((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5, (pA[2] + pB[2]) * 0.5);
            const dir = new THREE.Vector3(dx, dy, dz).normalize();
            beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
            cubeGrp.add(beam);
        }

        const innerCore = markNamedPart(makeMesh('penrose_inner_diamond',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.16 * S, 0.018 * S, 2, 2.4)), matBrass));
        innerCore.rotation.set(Math.PI * 0.25, Math.PI * 0.25, 0);
        cubeGrp.add(innerCore);
    } else if (illusionStyle === 'escher_stairs') {
        // Cascading Escher Impossible Corner Staircase climbing both walls
        const stepW = 0.34 * S, stepD = 0.16 * S, stepH = 0.11 * S;
        for (let i = 0; i < 6; i++) {
            const sy = L.floorTopY + (i + 0.5) * stepH - 0.006 * S;
            const sx = L.innerOrigin + stepW * 0.5 + 0.01 * S;
            const sz = L.innerOrigin + L.innerSpan * 0.72 - i * stepD * 0.88;
            const tread = markNamedPart(makeMesh(`escher_step_left_${i}`,
                bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepD, 0.010 * S, 1, 2.5)),
                i % 2 === 0 ? matIllusionLight : matIllusionDark));
            tread.position.set(sx, sy, sz);
            centerpieceGrp.add(tread);
        }
        const landingY = L.floorTopY + 6 * stepH;
        const landing = markNamedPart(makeMesh('escher_corner_landing',
            bakeConvexEdgeHighlight(makeRoundedBox(stepW + 0.04 * S, stepH, stepW + 0.04 * S, 0.012 * S, 2, smooth)), matWood));
        landing.position.set(L.innerOrigin + stepW * 0.5 + 0.01 * S, landingY - stepH * 0.5, L.innerOrigin + stepW * 0.5 + 0.01 * S);
        centerpieceGrp.add(landing);

        for (let i = 0; i < 5; i++) {
            const sy = landingY + (i + 0.5) * stepH;
            const sx = L.innerOrigin + stepW + 0.08 * S + i * stepD * 0.88;
            const sz = L.innerOrigin + stepW * 0.5 + 0.01 * S;
            const tread = markNamedPart(makeMesh(`escher_step_back_${i}`,
                bakeConvexEdgeHighlight(makeRoundedBox(stepD, stepH, stepW, 0.010 * S, 1, 2.5)),
                i % 2 === 0 ? matIllusionDark : matIllusionLight));
            tread.position.set(sx, sy, sz);
            centerpieceGrp.add(tread);
        }

        // Brass Escher handrail & impossible upper wall doorway
        makeStrutBetween('escher_rail_left',
            [L.innerOrigin + stepW - 0.02 * S, L.floorTopY + 0.34 * S, L.innerOrigin + L.innerSpan * 0.72],
            [L.innerOrigin + stepW - 0.02 * S, landingY + 0.28 * S, L.innerOrigin + stepW * 0.5],
            0.014 * S, matBrass, { parent: centerpieceGrp, embed: 0.01 * S });
        makeStrutBetween('escher_rail_back',
            [L.innerOrigin + stepW * 0.5, landingY + 0.28 * S, L.innerOrigin + stepW - 0.02 * S],
            [L.innerOrigin + stepW + 0.08 * S + 4 * stepD * 0.88, landingY + 5 * stepH + 0.24 * S, L.innerOrigin + stepW - 0.02 * S],
            0.014 * S, matBrass, { parent: centerpieceGrp, embed: 0.01 * S });

        const doorArch = markNamedPart(makeMesh('escher_impossible_door',
            makeRecessedPanel(0.32 * S, 0.52 * S, 0.045 * S, 0.036 * S, 0.028 * S, 0.008 * S), matTrim));
        doorArch.position.set(L.innerOrigin + stepW + 0.08 * S + 4.2 * stepD * 0.88, landingY + 5 * stepH + 0.24 * S, L.innerOrigin + 0.02 * S);
        const doorGlow = makeMesh('escher_door_glow',
            makeRoundedBox(0.22 * S, 0.42 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        doorGlow.position.set(doorArch.position.x, doorArch.position.y, L.innerOrigin + 0.018 * S);
        centerpieceGrp.add(doorArch, doorGlow);
    } else {
        // Ames Forced-Perspective Skewed Window Frame & Mismatched Scale Columns
        const amesPts = [
            [-0.28 * S, -0.22 * S], [0.28 * S, -0.14 * S],
            [0.24 * S, 0.24 * S], [-0.28 * S, 0.34 * S]
        ];
        const amesHole = [
            [-0.21 * S, -0.14 * S], [0.21 * S, -0.08 * S],
            [0.18 * S, 0.17 * S], [-0.21 * S, 0.24 * S]
        ];
        const amesFrameGeo = makeBeveledExtrude(amesPts, 0.045 * S, 0.008 * S, { holes: [amesHole] });
        const amesFrame = markNamedPart(makeMesh('ames_skewed_window', amesFrameGeo, matWood));
        amesFrame.position.set(L.innerCenter + 0.04 * S, L.floorTopY + L.wallH * 0.52, L.innerOrigin + 0.028 * S);
        centerpieceGrp.add(amesFrame);

        const colConfigs = [
            { name: 'ames_col_giant', x: L.innerOrigin + 0.28 * S, z: L.innerOrigin + 0.28 * S, h: 0.92 * S, r: 0.11 * S },
            { name: 'ames_col_tiny', x: L.innerOrigin + L.innerSpan * 0.72, z: L.innerOrigin + 0.26 * S, h: 0.48 * S, r: 0.075 * S }
        ];
        for (const col of colConfigs) {
            const cGeo = makeLatheProfile([
                [0, 0], [col.r * 1.25, 0], [col.r * 1.25, 0.05 * S], [col.r, 0.08 * S],
                [col.r * 0.92, col.h - 0.08 * S], [col.r * 1.22, col.h - 0.04 * S], [col.r * 1.22, col.h], [0, col.h]
            ], 14);
            const cMesh = markNamedPart(makeMesh(col.name, cGeo, matIllusionLight));
            cMesh.position.set(col.x, L.floorTopY - 0.006 * S, col.z);
            const orb = makeMesh(`${col.name}_orb`, new THREE.SphereGeometry(col.r * 0.82, 12, 10), matBrass);
            orb.position.set(col.x, L.floorTopY + col.h + col.r * 0.68, col.z);
            centerpieceGrp.add(cMesh, orb);
            cGeo.dispose();
        }
        const horizonBar = makeMesh('ames_horizon_strip',
            makeRoundedBox(L.innerSpan * 0.62, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5), matGlow, false);
        horizonBar.position.set(L.innerCenter, L.floorTopY + 0.56 * S, L.innerOrigin + 0.024 * S);
        horizonBar.rotation.z = -0.16;
        centerpieceGrp.add(horizonBar);
    }

    // 6. Optional Front-Right Brass Optical Viewing Stand, Photo-Spot Medallion & Museum Plaque
    if (hasViewingStand) {
        const vx = L.halfSpan - 0.26 * S;
        const vz = L.halfSpan - 0.26 * S;
        const standH = 1.02 * S;

        const baseGeo = makeLatheProfile([
            [0, 0], [L.rStandBase, 0], [L.rStandBase * 0.92, 0.032 * S],
            [0.036 * S, 0.07 * S], [0.022 * S, standH], [0, standH]
        ], 14);
        const standPost = markNamedPart(makeMesh('optical_viewer_stand', baseGeo, matBrass));
        standPost.position.set(vx, L.floorTopY - 0.006 * S, vz);
        animGroup.add(standPost);
        baseGeo.dispose();

        const viewHead = makeGroup('optical_viewfinder_head');
        viewHead.position.set(vx, L.floorTopY + standH + L.rViewRing * 0.72, vz);
        viewHead.rotation.y = Math.PI * 0.25;
        const ringGeo = makeLatheProfile([
            [L.rViewRing * 0.78, -0.025 * S], [L.rViewRing, -0.025 * S],
            [L.rViewRing, 0.025 * S], [L.rViewRing * 0.78, 0.025 * S], [L.rViewRing * 0.78, -0.025 * S]
        ], 16);
        const viewRing = markNamedPart(makeMesh('optical_viewfinder_ring', ringGeo, matBrass));
        viewRing.rotation.x = Math.PI * 0.5;
        const viewLens = makeMesh('optical_viewfinder_lens', new THREE.CylinderGeometry(L.rViewRing * 0.78, L.rViewRing * 0.78, 0.010 * S, 16), matGlass, false);
        viewLens.rotation.x = Math.PI * 0.5;
        viewHead.add(viewRing, viewLens);
        animGroup.add(viewHead);
        ringGeo.dispose();

        // Physical brass floor photo-spot disc + circular "STAND HERE" decal
        const discGeo = makeLatheProfile([[0, 0], [L.rPhotoDisc, 0], [L.rPhotoDisc * 0.96, 0.012 * S], [0, 0.012 * S]], 18);
        const photoDisc = markNamedPart(makeMesh('photo_spot_medallion', discGeo, matBrass));
        photoDisc.position.set(vx - 0.34 * S, L.floorTopY - 0.002 * S, vz + 0.02 * S);
        animGroup.add(photoDisc);
        discGeo.dispose();
        mountSurfaceDecal('photo_spot_decal', photoDisc, decalPhotoSpot,
            [L.rPhotoDisc * 1.72, L.rPhotoDisc * 1.72], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

        // Museum curator info plaque mounted on front end-cap of left wall via mountOnBounds
        const plaqueFrame = markNamedPart(makeMesh('curator_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.19 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass));
        mountOnBounds(plaqueFrame, wallLeft, '+z', -0.012 * S, [0.02 * S, -0.14 * S, 0], animGroup);
        mountSurfaceDecal('curator_plaque_decal', plaqueFrame, decalPlaque, [0.32 * S, 0.155 * S],
            { face: '+z', surfaceOffset: 0.0045 });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [cx, L.floorTopY + (illusionStyle === 'penrose_cube' ? L.pedestalH : 0.02 * S), cz], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('front_entry', animGroup, [0, 0, L.halfSpan], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(plinthMesh, { name: 'col_plinth_floor', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallBack, { name: 'col_wall_back', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallLeft, { name: 'col_wall_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(centerpieceGrp, { name: 'col_centerpiece', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}