// Asset: foam_pad_mattress | Pack: interior | OpenPoly3D V1.0 Recipe
// Tri-Fold Memory Foam Pad Mattress with Quilted Topper, Side Air-Mesh Vents, Bolster Pillow & Hinged Fold Panel
export const meta = {
    id: 'foam_pad_mattress',
    name: 'Tri-Fold Foam Pad Mattress',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_pad', 'foldable_mattress', 'surface_placement'],
    sceneTags: ['mattress', 'foam_pad', 'futon', 'bedding', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oatmeal_sage', options: ['oatmeal_sage', 'nordic_navy', 'terracotta_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.40, step: 0.10 },
        hasBolsterPillow: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oatmeal Sage Foam Pad', values: { colorway: 'oatmeal_sage', accentColor: '', widthSpan: 1.05, hasBolsterPillow: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Pad', values: { colorway: 'nordic_navy', accentColor: '', widthSpan: 0.85, hasBolsterPillow: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Folded Lounger', values: { colorway: 'terracotta_cream', accentColor: '', widthSpan: 1.40, hasBolsterPillow: true, openAmount: 0.6, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Night Mode', values: { colorway: 'nordic_navy', accentColor: '#FF9E2C', widthSpan: 1.05, hasBolsterPillow: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Airing Folded Pad', values: { colorway: 'terracotta_cream', accentColor: '#00E5FF', widthSpan: 1.25, hasBolsterPillow: false, openAmount: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rolled_camping_pad', 'low_tatami_bed_frame', 'quilted_throw_blanket', 'bedside_storage_caddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oatmeal_sage', 'nordic_navy', 'terracotta_cream'], 'oatmeal_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.85, 1.40, 1.05);
    const hasBolsterPillow = options.hasBolsterPillow !== undefined ? Boolean(options.hasBolsterPillow) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBolsterPillow, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oatmeal_sage: { cover: '#EDE4D5', base: '#3F4846', trim: '#6E8F78', bolster: '#D9CBB8', strap: '#5A4A3A', metal: '#D4A24C', glow: '#FF9E2C' },
        nordic_navy: { cover: '#DCE3EC', base: '#2C3442', trim: '#3A5A8C', bolster: '#B8C7DC', strap: '#38414F', metal: '#B8C4D0', glow: '#7BD4FF' },
        terracotta_cream: { cover: '#F4EAE0', base: '#4A3B36', trim: '#C4684B', bolster: '#E5CFC0', strap: '#5C4033', metal: '#D4A24C', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.oatmeal_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padW: widthSpan * S,
        padH: 0.165 * S,
        baseH: 0.072 * S,
        topH: 0.101 * S,
        rearLen: 0.94 * S,
        frontLen: 0.90 * S,
        hingeZ: -0.02 * S,
        seamGap: 0.012 * S,
        rPipe: 0.010 * S,
        rBolster: 0.088 * S,
        bolsterLen: widthSpan * 0.78 * S,
        maxFoldRad: 1.34,
        hasBolsterPillow
    });

    const matCover = makeMat('mat_foam_cover', 'primary_surface', {
        color: pal.cover, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matBase = makeMat('mat_foam_base', 'secondary_trim', {
        color: pal.base, roughness: 0.90, metalness: 0.02,
        microKind: 'rubber', weathering: 'none'
    });
    const matTrim = makeMat('mat_piping_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.78, metalness: 0.03,
        microKind: 'cloth'
    });
    const matBolster = makeMat('mat_bolster_fabric', 'cloth_accent', {
        color: pal.bolster, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_carry_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.80, metalness: 0.03,
        microKind: 'woven_basket'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matNightLens = makeMat('mat_night_lens', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_brand_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E8F78';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3F4846';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CLOUDFOAM', w * 0.5, h * 0.44, w - 36);
        ctx.fillStyle = '#6E8F78';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('DUAL-DENSITY PAD', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.82, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oatmeal_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foam_cover) matByName.mat_foam_cover.color.set(p.cover);
        if (matByName.mat_foam_base) matByName.mat_foam_base.color.set(p.base);
        if (matByName.mat_piping_trim) matByName.mat_piping_trim.color.set(p.trim);
        if (matByName.mat_bolster_fabric) matByName.mat_bolster_fabric.color.set(p.bolster);
        if (matByName.mat_carry_strap) matByName.mat_carry_strap.color.set(p.strap);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_night_lens) {
            matByName.mat_night_lens.color.set(g);
            setDayEmissive(matByName.mat_night_lens, g, 0.15);
            setNightEmissive(matByName.mat_night_lens, g, 1.45);
        }
    });

    // ---- Rear Stationary Section (Head + Mid-Upper) ----
    const rearCenterZ = L.hingeZ - L.seamGap * 0.5 - L.rearLen * 0.5;
    const rearBase = markNamedPart(makeMesh(
        'mattress_base_rear',
        makeRoundedBox(L.padW, L.baseH, L.rearLen, 0.024 * S, 2, 2.35),
        matBase
    ));
    rearBase.position.set(0, L.baseH * 0.5, rearCenterZ);
    animGroup.add(rearBase);

    const rearTop = markNamedPart(makeMesh(
        'mattress_top_rear',
        makeRoundedBox(L.padW - 0.016 * S, L.topH, L.rearLen - 0.016 * S, 0.036 * S, 3, 2.15),
        matCover
    ));
    rearTop.position.set(0, L.padH - L.topH * 0.5, rearCenterZ);
    animGroup.add(rearTop);

    // Quilted ribs & tuft buttons on rear top surface
    const ribW = L.padW - 0.14 * S;
    const ribGeo = makeRoundedBox(ribW, 0.020 * S, 0.11 * S, 0.010 * S, 2, 2.1);
    const btnGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.014 * S, 8);
    const rearRibOffsets = [-0.26 * S, 0.02 * S, 0.28 * S];
    for (let i = 0; i < rearRibOffsets.length; i++) {
        const rz = rearCenterZ + rearRibOffsets[i];
        const rib = makeMesh(`mattress_quilt_rear_${i + 1}`, ribGeo, matCover);
        rib.position.set(0, L.padH - 0.002 * S, rz);
        animGroup.add(rib);
        for (const sx of [-1, 1]) {
            const btn = makeMesh(`mattress_tuft_rear_${i + 1}_${sx > 0 ? 'l' : 'r'}`, btnGeo, matTrim);
            btn.position.set(sx * L.padW * 0.25, L.padH + 0.006 * S, rz);
            animGroup.add(btn);
        }
    }

    // Rear perimeter piping welt
    const rearPipeY = L.padH - 0.018 * S;
    const hwRear = L.padW * 0.5 - 0.012 * S;
    const hzRearMin = rearCenterZ - L.rearLen * 0.5 + 0.012 * S;
    const hzRearMax = rearCenterZ + L.rearLen * 0.5 - 0.012 * S;
    const rearPipe = makeMesh(
        'mattress_piping_rear',
        makeTaperedTube([
            [-hwRear, rearPipeY, hzRearMin], [hwRear, rearPipeY, hzRearMin],
            [hwRear, rearPipeY, hzRearMax], [-hwRear, rearPipeY, hzRearMax]
        ], L.rPipe, 32, 8, { closed: true }),
        matTrim
    );
    animGroup.add(rearPipe);

    // Side air-mesh vents + carry handles on rear section
    const ventGeo = makeRecessedPanel(0.020 * S, 0.044 * S, L.rearLen * 0.58, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
    const ventGeoNeg = makeRecessedPanel(0.020 * S, 0.044 * S, L.rearLen * 0.58, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '-x' });
    const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`mattress_vent_rear_${tag}`, sgn > 0 ? ventGeo : ventGeoNeg, matTrim);
        vent.position.set(sgn * (L.padW * 0.5 + 0.002 * S), L.baseH * 0.54, rearCenterZ);
        animGroup.add(vent);

        const hx = sgn * (L.padW * 0.5 - 0.004 * S);
        const hOut = sgn * (L.padW * 0.5 + 0.032 * S);
        const hy = L.padH * 0.56;
        const handle = markNamedPart(makeMesh(
            `mattress_handle_${tag}`,
            makeTaperedTube([
                [hx, hy, rearCenterZ - 0.14 * S],
                [hOut, hy, rearCenterZ - 0.08 * S],
                [hOut, hy, rearCenterZ + 0.08 * S],
                [hx, hy, rearCenterZ + 0.14 * S]
            ], 0.011 * S, 16, 6, { profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] }),
            matStrap
        ));
        animGroup.add(handle);
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`mattress_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.rotation.z = Math.PI * 0.5;
            riv.position.set(sgn * (L.padW * 0.5 + 0.004 * S), hy, rearCenterZ + sz * 0.135 * S);
            animGroup.add(riv);
        }
    }

    // Rear (-Z) removable-cover zipper track & pull tab (Back 3/4 polish)
    const rearFaceZ = rearCenterZ - L.rearLen * 0.5;
    const zipTrack = markNamedPart(makeMesh(
        'mattress_rear_zipper_track',
        makeRoundedBox(L.padW * 0.72, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matTrim
    ));
    zipTrack.position.set(0, L.baseH + 0.004 * S, rearFaceZ - 0.002 * S);
    const zipPull = makeMesh(
        'mattress_rear_zipper_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matMetal
    );
    zipPull.position.set(L.padW * 0.31, L.baseH - 0.008 * S, rearFaceZ - 0.012 * S);
    zipPull.rotation.x = 0.25;
    animGroup.add(zipTrack, zipPull);

    // Subtle bedside clip-on nightlight on rear-left corner (-Z, +X)
    const clipX = L.padW * 0.42;
    const clipZ = rearFaceZ + 0.02 * S;
    const nightClipBody = markNamedPart(makeMesh(
        'mattress_night_clip_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.038 * S, 0.052 * S, 0.012 * S, 2, 2.4)),
        matBase
    ));
    nightClipBody.position.set(clipX, L.padH + 0.006 * S, clipZ);
    const nightClipLens = makeMesh(
        'mattress_night_clip_lens',
        makeRoundedBox(0.044 * S, 0.014 * S, 0.032 * S, 0.006 * S, 2, 2.3),
        matNightLens, false
    );
    nightClipLens.position.set(clipX, L.padH + 0.024 * S, clipZ + 0.004 * S);
    animGroup.add(nightClipBody, nightClipLens);

    // Optional Bolster Pillow (Structure knob)
    if (hasBolsterPillow) {
        const halfBLen = L.bolsterLen * 0.5;
        const bolsterGeo = makeLatheProfile([
            [0, -halfBLen],
            [L.rBolster * 0.68, -halfBLen + 0.016 * S],
            [L.rBolster * 0.96, -halfBLen + 0.055 * S],
            [L.rBolster, 0],
            [L.rBolster * 0.96, halfBLen - 0.055 * S],
            [L.rBolster * 0.68, halfBLen - 0.016 * S],
            [0, halfBLen]
        ], 16, [1.0, 1.0, 1.24]);
        const bolsterZ = rearCenterZ - L.rearLen * 0.26;
        const bolsterY = L.padH + L.rBolster * 0.84;
        const bolster = markNamedPart(makeMesh('mattress_bolster_pillow', bolsterGeo, matBolster));
        bolster.rotation.z = Math.PI * 0.5;
        bolster.position.set(0, bolsterY, bolsterZ);
        animGroup.add(bolster);
        bolsterGeo.dispose();

        const pipeRingGeo = new THREE.TorusGeometry(L.rBolster * 0.72, 0.009 * S, 8, 16);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ring = makeMesh(`bolster_piping_${tag}`, pipeRingGeo, matTrim);
            ring.rotation.y = Math.PI * 0.5;
            ring.scale.set(1.22, 1.0, 1.0);
            ring.position.set(sx * (halfBLen - 0.014 * S), bolsterY, bolsterZ);
            const endBtn = makeMesh(`bolster_button_${tag}`, btnGeo, matMetal);
            endBtn.rotation.z = Math.PI * 0.5;
            endBtn.position.set(sx * (halfBLen + 0.002 * S), bolsterY, bolsterZ);
            animGroup.add(ring, endBtn);
        }
        pipeRingGeo.dispose();
    }

    // Flexible top fabric hinge bridge across fold seam
    const hingeBridge = makeMesh(
        'mattress_fold_hinge_bridge',
        makeRoundedBox(L.padW - 0.03 * S, 0.018 * S, 0.052 * S, 0.008 * S, 2, 2.3),
        matTrim
    );
    hingeBridge.position.set(0, L.padH - 0.004 * S, L.hingeZ);
    animGroup.add(hingeBridge);

    // ---- Articulated Front Folding Section (lid_pivot at top seam, Z <= baseCenter.z) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.padH, L.hingeZ], {
        role: 'mattress_fold_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-80, 0] }, defaultOpenRatio: openAmount
    }));
    const lidFoldOff = makeOffsetGroup(lidPivot, 'lid_fold_offset', { rot: [-openAmount * L.maxFoldRad, 0, 0] });

    const frontLocalCenterZ = L.seamGap * 0.5 + L.frontLen * 0.5;
    const frontBase = markNamedPart(makeMesh(
        'mattress_base_front',
        makeRoundedBox(L.padW, L.baseH, L.frontLen, 0.024 * S, 2, 2.35),
        matBase
    ));
    frontBase.position.set(0, -L.padH + L.baseH * 0.5, frontLocalCenterZ);
    lidFoldOff.add(frontBase);

    const frontTop = markNamedPart(makeMesh(
        'mattress_top_front',
        makeRoundedBox(L.padW - 0.016 * S, L.topH, L.frontLen - 0.016 * S, 0.036 * S, 3, 2.15),
        matCover
    ));
    frontTop.position.set(0, -L.topH * 0.5, frontLocalCenterZ);
    lidFoldOff.add(frontTop);

    // Quilted ribs & tuft buttons on front panel
    const frontRibOffsets = [-0.25 * S, 0.02 * S, 0.27 * S];
    for (let i = 0; i < frontRibOffsets.length; i++) {
        const fz = frontLocalCenterZ + frontRibOffsets[i];
        const rib = makeMesh(`mattress_quilt_front_${i + 1}`, ribGeo, matCover);
        rib.position.set(0, -0.002 * S, fz);
        lidFoldOff.add(rib);
        for (const sx of [-1, 1]) {
            const btn = makeMesh(`mattress_tuft_front_${i + 1}_${sx > 0 ? 'l' : 'r'}`, btnGeo, matTrim);
            btn.position.set(sx * L.padW * 0.25, 0.006 * S, fz);
            lidFoldOff.add(btn);
        }
    }

    // Front perimeter piping welt
    const fPipeY = -0.018 * S;
    const fzMin = frontLocalCenterZ - L.frontLen * 0.5 + 0.012 * S;
    const fzMax = frontLocalCenterZ + L.frontLen * 0.5 - 0.012 * S;
    const frontPipe = makeMesh(
        'mattress_piping_front',
        makeTaperedTube([
            [-hwRear, fPipeY, fzMin], [hwRear, fPipeY, fzMin],
            [hwRear, fPipeY, fzMax], [-hwRear, fPipeY, fzMax]
        ], L.rPipe, 32, 8, { closed: true }),
        matTrim
    );
    lidFoldOff.add(frontPipe);

    // Front side air-mesh vents + compression cinch straps & buckles
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ventF = makeMesh(`mattress_vent_front_${tag}`, sgn > 0 ? ventGeo : ventGeoNeg, matTrim);
        ventF.position.set(sgn * (L.padW * 0.5 + 0.002 * S), -L.padH + L.baseH * 0.54, frontLocalCenterZ);
        lidFoldOff.add(ventF);

        const strapZ = frontLocalCenterZ + L.frontLen * 0.5 + 0.005 * S;
        const strapX = sgn * L.padW * 0.28;
        const cinchStrap = makeMesh(
            `mattress_cinch_strap_${tag}`,
            makeRoundedBox(0.044 * S, L.padH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5),
            matStrap
        );
        cinchStrap.position.set(strapX, -L.padH * 0.52, strapZ);
        const buckle = markNamedPart(makeMesh(
            `mattress_cinch_buckle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.020 * S, 0.006 * S, 1, 2.5)),
            matMetal
        ));
        buckle.position.set(strapX, -L.padH * 0.50, strapZ + 0.008 * S);
        lidFoldOff.add(cinchStrap, buckle);
    }

    // Woven brand label patch & decal on front (+Z) face
    const brandTag = markNamedPart(makeMesh(
        'mattress_brand_tag',
        makeRoundedBox(0.16 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matTrim
    ));
    brandTag.position.set(0, -L.padH * 0.48, frontLocalCenterZ + L.frontLen * 0.5 + 0.005 * S);
    lidFoldOff.add(brandTag);
    mountSurfaceDecal('mattress_brand_decal', brandTag, matBrandDecal, [0.148 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: lidFoldOff
    });

    ribGeo.dispose(); btnGeo.dispose(); ventGeo.dispose(); ventGeoNeg.dispose(); rivetGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('interior_socket', animGroup, [0, L.padH, rearCenterZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidFoldOff, [0, 0, frontLocalCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider([rearBase, rearTop], { name: 'col_mattress_rear', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([frontBase, frontTop], { name: 'col_mattress_front', type: 'box', parentNode: lidFoldOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}