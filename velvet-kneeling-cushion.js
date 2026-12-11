// Asset: velvet_kneeling_cushion | Pack: interior | OpenPoly3D V1.0 Recipe
// Plush tufted velvet kneeling cushion with braided gold piping, optional turned hardwood plinth & bullion tassels, embroidered medallion, and rear brass carry handle.
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'velvet_kneeling_cushion',
    name: 'Velvet Kneeling Cushion',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['kneeling_cushion', 'seating_lounge', 'surface_placement'],
    sceneTags: ['cushion', 'velvet', 'kneeling', 'furniture', 'interior', 'tufted', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_crimson', options: ['royal_crimson', 'imperial_indigo', 'emerald_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cushionWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        hasTasselsAndPlinth: { type: 'boolean', group: 'structure', default: true },
        hasEmbroideredMedallion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Crimson Plinth',
            values: { colorway: 'royal_crimson', accentColor: '', cushionWidth: 0.56, hasTasselsAndPlinth: true, hasEmbroideredMedallion: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Simple Indigo Floor Pad',
            values: { colorway: 'imperial_indigo', accentColor: '', cushionWidth: 0.46, hasTasselsAndPlinth: false, hasEmbroideredMedallion: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Ceremonial Kneeler',
            values: { colorway: 'royal_crimson', accentColor: '#FFB84D', cushionWidth: 0.68, hasTasselsAndPlinth: true, hasEmbroideredMedallion: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Candlelit Indigo Sanctuary',
            values: { colorway: 'imperial_indigo', accentColor: '#FF9E2C', cushionWidth: 0.60, hasTasselsAndPlinth: true, hasEmbroideredMedallion: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Emerald Floor Medallion',
            values: { colorway: 'emerald_velvet', accentColor: '#D4A24C', cushionWidth: 0.52, hasTasselsAndPlinth: false, hasEmbroideredMedallion: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['carved_prayer_kneeler', 'tufted_velvet_ottoman', 'brass_floor_candelabra', 'woven_meditation_mat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_crimson', 'imperial_indigo', 'emerald_velvet'], 'royal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cushionWidth = clamp(options.cushionWidth, 0.46, 0.68, 0.56);
    const hasTasselsAndPlinth = options.hasTasselsAndPlinth !== undefined ? Boolean(options.hasTasselsAndPlinth) : true;
    const hasEmbroideredMedallion = options.hasEmbroideredMedallion !== undefined ? Boolean(options.hasEmbroideredMedallion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, cushionWidth, hasTasselsAndPlinth, hasEmbroideredMedallion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_crimson: {
            velvet: '#8F1D2C', velvetDeep: '#6B1320', piping: '#D8A84E',
            wood: '#6B4226', leather: '#4B2E1E', brass: '#D4A24C', glow: '#FF9E2C'
        },
        imperial_indigo: {
            velvet: '#243A6E', velvetDeep: '#18284D', piping: '#DEC072',
            wood: '#563924', leather: '#332924', brass: '#D8B15B', glow: '#FFAE42'
        },
        emerald_velvet: {
            velvet: '#1F5C42', velvetDeep: '#15422F', piping: '#D4A24C',
            wood: '#7A4F2B', leather: '#4A3322', brass: '#D4A24C', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cushionW = cushionWidth * S;
    const cushionD = 0.38 * S;
    const footH = hasTasselsAndPlinth ? 0.032 * S : 0;
    const plinthTrayH = hasTasselsAndPlinth ? 0.036 * S : 0;
    const basePadH = hasTasselsAndPlinth ? 0 : 0.022 * S;
    const cushionBaseY = hasTasselsAndPlinth ? (footH + plinthTrayH - 0.014 * S) : (basePadH - 0.008 * S);
    const lowerH = 0.082 * S;
    const upperH = 0.094 * S;
    const upperCenterY = cushionBaseY + lowerH * 0.72 + upperH * 0.42;
    const topSurfaceY = upperCenterY + upperH * 0.5;

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.15, 2.45, 2.2),
        cushionW,
        cushionD,
        plinthW: cushionW + 0.044 * S,
        plinthD: cushionD + 0.044 * S,
        footH,
        plinthTrayH,
        basePadH,
        cushionBaseY,
        lowerH,
        upperH,
        lowerCenterY: cushionBaseY + lowerH * 0.5,
        upperCenterY,
        topSurfaceY,
        seamY: cushionBaseY + lowerH * 0.86,
        rPiping: 0.011 * S,
        rFoot: 0.026 * S,
        rButton: 0.016 * S,
        rMedallion: 0.072 * S,
        rRivets: 0.009 * S
    });

    const matVelvet = makeMat('mat_cushion_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.85,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matVelvetDeep = makeMat('mat_cushion_velvet_deep', 'primary_surface', {
        color: pal.velvetDeep, roughness: 0.90, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.95, aoMode: 'warm'
    });
    const matPiping = makeMat('mat_cushion_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.56, metalness: 0.24,
        microKind: 'woven_basket', normalScale: 0.75
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03,
        microKind: 'wood', normalScale: 0.65
    });
    const matLeather = makeMat('mat_base_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.03,
        microKind: 'leather', normalScale: 0.70
    });
    const matBrass = makeMat('mat_cushion_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlowPip = makeMat('mat_medallion_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const medallionDecalMat = makeCanvasDecal('decal_velvet_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.47;
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
        grad.addColorStop(0, pal.velvet);
        grad.addColorStop(1, pal.velvetDeep);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.piping;
        ctx.lineWidth = w * 0.038;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.piping;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(0, -rad * 0.16);
            ctx.quadraticCurveTo(rad * 0.11, -rad * 0.40, 0, -rad * 0.66);
            ctx.quadraticCurveTo(-rad * 0.11, -rad * 0.40, 0, -rad * 0.16);
            ctx.fill();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, roughness: 0.62, metalness: 0.22,
        clipCircle: true, transparent: true, alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cushion_velvet) matByName.mat_cushion_velvet.color.set(p.velvet);
        if (matByName.mat_cushion_velvet_deep) matByName.mat_cushion_velvet_deep.color.set(p.velvetDeep);
        if (matByName.mat_cushion_piping) matByName.mat_cushion_piping.color.set(p.piping);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_base_leather) matByName.mat_base_leather.color.set(p.leather);
        if (matByName.mat_cushion_brass) matByName.mat_cushion_brass.color.set(p.brass);
        if (matByName.mat_medallion_glow) {
            matByName.mat_medallion_glow.color.set(g);
            setDayEmissive(matByName.mat_medallion_glow, g, 0.18);
            setNightEmissive(matByName.mat_medallion_glow, g, 1.35);
        }
    });

    // 1. Base Plinth or Stitched Leather Floor Pad
    if (hasTasselsAndPlinth) {
        const plinthTray = markNamedPart(makeMesh(
            'cushion_plinth_tray',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.plinthW, L.plinthTrayH, L.plinthD, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' })),
            matWood
        ));
        plinthTray.position.set(0, L.footH + L.plinthTrayH * 0.5 - 0.006 * S, 0);
        animGroup.add(plinthTray);

        const footGeo = makeLatheProfile([
            [0, 0], [L.rFoot * 0.72, 0], [L.rFoot, L.footH * 0.42],
            [L.rFoot * 0.92, L.footH * 0.78], [L.rFoot * 0.68, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
        ], lodSeg(12, 8));
        const footCollarGeo = makeLatheProfile([
            [0, 0], [L.rFoot * 0.86, 0], [L.rFoot * 0.92, 0.009 * S], [L.rFoot * 0.78, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(12, 8));
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthTrayH * 0.68, 0.014 * S, 0.004 * S, 1, 2.5));

        const fx = L.plinthW * 0.5 - 0.048 * S;
        const fz = L.plinthD * 0.5 - 0.048 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const foot = markNamedPart(makeMesh(`plinth_foot_${tag}`, footGeo, matWood));
                foot.position.set(sx * fx, 0, sz * fz);
                const collar = makeMesh(`plinth_collar_${tag}`, footCollarGeo, matBrass);
                collar.position.set(sx * fx, L.footH - 0.010 * S, sz * fz);
                const bracket = makeMesh(`plinth_corner_trim_${tag}`, bracketGeo, matBrass);
                bracket.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), L.footH + L.plinthTrayH * 0.44, sz * (L.plinthD * 0.5 + 0.002 * S));
                animGroup.add(foot, collar, bracket);
            }
        }
        footGeo.dispose();
        footCollarGeo.dispose();
        bracketGeo.dispose();
    } else {
        const floorPad = markNamedPart(makeMesh(
            'cushion_base_leather_pad',
            makeRoundedBox(L.cushionW * 0.95, L.basePadH, L.cushionD * 0.94, 0.008 * S, 2, 2.4),
            matLeather
        ));
        floorPad.position.set(0, L.basePadH * 0.5, 0);
        animGroup.add(floorPad);
    }

    // 2. Primary Sculpted Double-Tier Velvet Cushion Massing
    const lowerGusset = markNamedPart(makeMesh(
        'cushion_lower_gusset',
        makeRoundedBox(L.cushionW, L.lowerH, L.cushionD, 0.036 * S, 3, L.smooth),
        matVelvetDeep
    ));
    lowerGusset.position.set(0, L.lowerCenterY, 0);

    const upperCrown = markNamedPart(makeMesh(
        'cushion_upper_crown',
        makeRoundedBox(L.cushionW * 0.97, L.upperH, L.cushionD * 0.96, 0.048 * S, 3, 2.15),
        matVelvet
    ));
    upperCrown.position.set(0, L.upperCenterY, 0);
    animGroup.add(lowerGusset, upperCrown);

    // 3. Continuous Gold-Braided Perimeter Piping Cords (Upper & Lower Seams)
    const buildPipingLoop = (name, halfW, halfD, yPos, rTube, cornerInset) => {
        const pts = [];
        const stepsPerCorner = 4;
        const corners = [
            { cx: halfW - cornerInset, cz: halfD - cornerInset, a0: 0, a1: Math.PI * 0.5 },
            { cx: -halfW + cornerInset, cz: halfD - cornerInset, a0: Math.PI * 0.5, a1: Math.PI },
            { cx: -halfW + cornerInset, cz: -halfD + cornerInset, a0: Math.PI, a1: Math.PI * 1.5 },
            { cx: halfW - cornerInset, cz: -halfD + cornerInset, a0: Math.PI * 1.5, a1: Math.PI * 2.0 }
        ];
        for (const c of corners) {
            for (let i = 0; i <= stepsPerCorner; i++) {
                const a = c.a0 + (c.a1 - c.a0) * (i / stepsPerCorner);
                pts.push([c.cx + Math.cos(a) * cornerInset, yPos, c.cz + Math.sin(a) * cornerInset]);
            }
        }
        const geo = makeTaperedTube(pts, rTube, lodSeg(48, 28), lodSeg(8, 6), { closed: true, profile: 'round' });
        return markNamedPart(makeMesh(name, geo, matPiping));
    };

    const upperPiping = buildPipingLoop('cushion_piping_upper', L.cushionW * 0.492, L.cushionD * 0.488, L.seamY, L.rPiping, 0.048 * S);
    const lowerPiping = buildPipingLoop('cushion_piping_lower', L.cushionW * 0.490, L.cushionD * 0.486, L.cushionBaseY + 0.016 * S, L.rPiping * 0.92, 0.044 * S);
    animGroup.add(upperPiping, lowerPiping);

    // 4. Diamond Tufting Buttons, Recessed Collars & Quilted Cross-Stitching (Top-Down Hero Detail)
    const tuftCollarGeo = makeLatheProfile([
        [0, 0], [L.rButton * 1.45, 0], [L.rButton * 1.38, 0.008 * S],
        [L.rButton * 0.92, 0.011 * S], [0, 0.006 * S]
    ], lodSeg(12, 8));
    const tuftBtnGeo = makeLatheProfile([
        [0, 0], [L.rButton, 0.002 * S], [L.rButton * 0.95, 0.011 * S],
        [L.rButton * 0.55, 0.016 * S], [0, 0.017 * S]
    ], lodSeg(12, 8));

    const txSpan = L.cushionW * 0.30;
    const tzSpan = L.cushionD * 0.24;
    const tuftCoords = [
        [-txSpan, -tzSpan, 'rf'], [0, -tzSpan, 'cf'], [txSpan, -tzSpan, 'lf'],
        [-txSpan, tzSpan, 'rb'], [0, tzSpan, 'cb'], [txSpan, tzSpan, 'lb']
    ];
    for (const [tx, tz, tag] of tuftCoords) {
        const distNorm = Math.hypot(tx / (L.cushionW * 0.5), tz / (L.cushionD * 0.5));
        const yDrop = distNorm * distNorm * 0.011 * S;
        const baseY = L.topSurfaceY - 0.010 * S - yDrop;
        const collar = makeMesh(`tuft_collar_${tag}`, tuftCollarGeo, matVelvetDeep);
        collar.position.set(tx, baseY, tz);
        const btn = markNamedPart(makeMesh(`tuft_button_${tag}`, tuftBtnGeo, matBrass));
        btn.position.set(tx, baseY + 0.003 * S, tz);
        animGroup.add(collar, btn);
    }
    tuftCollarGeo.dispose();
    tuftBtnGeo.dispose();

    // Side & Rear Stitched Gusset Straps + Upholstery Studs (Ensures 360-degree & Compact Polish)
    const strapGeo = makeRoundedBox(0.022 * S, L.lowerH * 0.72, 0.014 * S, 0.005 * S, 1, 2.5);
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivets, 0], [L.rRivets * 0.85, 0.006 * S], [0, 0.008 * S]
    ], lodSeg(8, 6));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const strap = makeMesh(`gusset_strap_${tag}_${zTag}`, strapGeo, matLeather);
            strap.position.set(sx * (L.cushionW * 0.5 - 0.002 * S), L.lowerCenterY, sz * L.cushionD * 0.24);
            strap.rotation.y = Math.PI * 0.5;
            const rivet = makeMesh(`gusset_stud_${tag}_${zTag}`, rivetGeo, matBrass);
            rivet.position.set(sx * (L.cushionW * 0.5 + 0.003 * S), L.lowerCenterY, sz * L.cushionD * 0.24);
            rivet.rotation.z = -sx * Math.PI * 0.5;
            animGroup.add(strap, rivet);
        }
    }

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rearTab = makeMesh(`rear_stitch_tab_${tag}`, makeRoundedBox(0.028 * S, 0.036 * S, 0.014 * S, 0.005 * S, 1, 2.5), matLeather);
        rearTab.position.set(sx * (L.cushionW * 0.26), L.lowerCenterY, -L.cushionD * 0.5 + 0.002 * S);
        const rearStud = makeMesh(`rear_brass_stud_${tag}`, rivetGeo, matBrass);
        rearStud.position.set(sx * (L.cushionW * 0.26), L.lowerCenterY, -L.cushionD * 0.5 - 0.004 * S);
        rearStud.rotation.x = -Math.PI * 0.5;
        animGroup.add(rearTab, rearStud);
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    // 5. Optional 4 Corner Bullion Tassels (Structure Knob 1)
    if (hasTasselsAndPlinth) {
        const bellGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.018 * S, 0.012 * S], [0.011 * S, 0.024 * S], [0, 0.026 * S]
        ], lodSeg(10, 8));
        const skirtGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.004 * S], [0.020 * S, 0.034 * S], [0.014 * S, 0.056 * S], [0, 0.058 * S]
        ], lodSeg(12, 8));

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cx = sx * (L.cushionW * 0.5 - 0.016 * S);
                const cz = sz * (L.cushionD * 0.5 - 0.016 * S);
                const ox = sx * 0.026 * S;
                const oz = sz * 0.026 * S;

                const cordGeo = makeTaperedTube([
                    [cx - sx * 0.012 * S, L.seamY, cz - sz * 0.012 * S],
                    [cx + ox * 0.65, L.seamY - 0.008 * S, cz + oz * 0.65],
                    [cx + ox, L.seamY - 0.026 * S, cz + oz]
                ], 0.007 * S, 10, 6);
                const cord = makeMesh(`tassel_cord_${tag}`, cordGeo, matPiping);

                const bell = markNamedPart(makeMesh(`tassel_bell_${tag}`, bellGeo, matBrass));
                bell.position.set(cx + ox, L.seamY - 0.046 * S, cz + oz);
                bell.rotation.set(sz * 0.18, 0, -sx * 0.18);

                const skirt = markNamedPart(makeMesh(`tassel_skirt_${tag}`, skirtGeo, matPiping));
                skirt.position.set(cx + ox * 1.12, L.seamY - 0.098 * S, cz + oz * 1.12);
                skirt.rotation.set(sz * 0.18, 0, -sx * 0.18);

                animGroup.add(cord, bell, skirt);
            }
        }
        bellGeo.dispose();
        skirtGeo.dispose();
    }

    // 6. Optional Central Embroidered Medallion & Rear Brass Carry Handle (Structure Knob 2)
    if (hasEmbroideredMedallion) {
        const medPadGeo = makeLatheProfile([
            [0, 0], [L.rMedallion * 1.06, 0], [L.rMedallion, 0.010 * S],
            [L.rMedallion * 0.92, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(20, 14));
        const medPad = markNamedPart(makeMesh('cushion_medallion_pad', medPadGeo, matPiping));
        medPad.position.set(0, L.topSurfaceY - 0.005 * S, 0);
        animGroup.add(medPad);
        medPadGeo.dispose();

        const decalDiam = L.rMedallion * 1.72;
        mountSurfaceDecal('cushion_medallion_emblem', medPad, medallionDecalMat, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const pipGeo = makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.006 * S, 0.005 * S], [0, 0.007 * S]
        ], 8);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const pip = makeMesh(`medallion_glow_pip_${i}`, pipGeo, matGlowPip, false);
            pip.position.set(Math.cos(a) * L.rMedallion * 0.96, L.topSurfaceY + 0.006 * S, Math.sin(a) * L.rMedallion * 0.96);
            animGroup.add(pip);
        }
        pipGeo.dispose();

        // Rear -Z Brass & Leather Carry Handle (Rich Back 3/4 Silhouette)
        const handleSpan = 0.11 * S;
        const backZ = -L.cushionD * 0.5;
        const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            const esc = makeMesh(`rear_handle_mount_${sx > 0 ? 'l' : 'r'}`, escGeo, matBrass);
            esc.position.set(sx * handleSpan * 0.5, L.lowerCenterY + 0.006 * S, backZ - 0.002 * S);
            animGroup.add(esc);
        }
        escGeo.dispose();

        const handleBarGeo = makeTaperedTube([
            [-handleSpan * 0.5, L.lowerCenterY + 0.006 * S, backZ - 0.002 * S],
            [-handleSpan * 0.44, L.lowerCenterY + 0.006 * S, backZ - 0.032 * S],
            [0, L.lowerCenterY + 0.006 * S, backZ - 0.038 * S],
            [handleSpan * 0.44, L.lowerCenterY + 0.006 * S, backZ - 0.032 * S],
            [handleSpan * 0.5, L.lowerCenterY + 0.006 * S, backZ - 0.002 * S]
        ], 0.008 * S, 16, 8);
        const handleBar = markNamedPart(makeMesh('rear_carry_handle', handleBarGeo, matBrass));
        animGroup.add(handleBar);
    }

    addSocket('seat_point', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_cushion_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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