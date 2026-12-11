// Asset: neon_cocktail_bar | Pack: interior | OpenPoly3D V1.0 Recipe
// Two-tier neon cocktail bar with fluted front wainscoting, brass footrest rail, draft tower,
// backlit bottle display, outward-swinging rear service doors, sliding chill drawer, and optional overhead neon marquee rack.

export const meta = {
    id: 'neon_cocktail_bar',
    name: 'Neon Cocktail Bar',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bar', 'cocktail', 'neon', 'lounge', 'furniture', 'interior', 'nightlife', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_magenta', options: ['cyber_magenta', 'miami_teal', 'amber_speakeasy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cyber Magenta Lounge',
            values: { colorway: 'cyber_magenta', accentColor: '', widthSpan: 1.80, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Speakeasy Bar',
            values: { colorway: 'amber_speakeasy', accentColor: '', widthSpan: 1.40, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Miami Cocktail Bar',
            values: { colorway: 'miami_teal', accentColor: '', widthSpan: 2.20, hasOverheadRack: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Neon Glow',
            values: { colorway: 'cyber_magenta', accentColor: '#00E5FF', widthSpan: 1.80, hasOverheadRack: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open-Top Lounge Counter',
            values: { colorway: 'miami_teal', accentColor: '#FF3B6B', widthSpan: 2.00, hasOverheadRack: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['neon_bar_stool', 'retro_jukebox_cabinet', 'lounge_velvet_booth', 'neon_cocktail_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_magenta', 'miami_teal', 'amber_speakeasy'], 'cyber_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cyber_magenta: {
            body: '#252336', counter: '#1B1C28', trim: '#D4A24C', darkMetal: '#2A2E3A',
            pad: '#4A2346', neonPrimary: '#FF3B6B', neonSecondary: '#00E5FF',
            bottleA: '#2CE6A8', bottleB: '#FF6B9D', bottleC: '#FFB347'
        },
        miami_teal: {
            body: '#1D3C45', counter: '#ECE7DF', trim: '#C6D2DC', darkMetal: '#26323B',
            pad: '#2A5C6A', neonPrimary: '#00E5FF', neonSecondary: '#FF5E9C',
            bottleA: '#FF6F61', bottleB: '#56D8E8', bottleC: '#FFD166'
        },
        amber_speakeasy: {
            body: '#5C3820', counter: '#2A2320', trim: '#D4A24C', darkMetal: '#2E2A28',
            pad: '#4E2A24', neonPrimary: '#FF9E2C', neonSecondary: '#FFE082',
            bottleA: '#3B8C5A', bottleB: '#C93B4B', bottleC: '#E59A38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_magenta;
    const neonPrimaryHex = resolveHex(accentColor, pal.neonPrimary);
    const neonSecondaryHex = pal.neonSecondary;

    const L = strictLayout({
        S,
        barW: widthSpan * S,
        barD: 0.72 * S,
        plinthH: 0.10 * S,
        workH: 0.82 * S,
        serveH: 0.98 * S,
        topThick: 0.052 * S,
        serveDepth: 0.34 * S,
        overhangFront: 0.09 * S,
        drawerW: 0.46 * S,
        drawerH: 0.13 * S,
        drawerD: 0.40 * S,
        drawerStroke: 0.28 * S,
        doorH: 0.52 * S,
        canopyH: 2.02 * S,
        canopyBeamH: 0.11 * S,
        canopyD: 0.44 * S,
        rColumn: 0.024 * S,
        rRail: 0.017 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const isWoodStyle = colorway === 'amber_speakeasy';

    const matBody = makeMat('mat_bar_body', isWoodStyle ? 'wood_natural' : 'primary_surface', {
        color: pal.body, roughness: isWoodStyle ? 0.72 : 0.46, metalness: isWoodStyle ? 0.03 : 0.08,
        microKind: isWoodStyle ? 'wood' : 'panel_lines'
    });
    const matCounter = makeMat('mat_bar_counter', 'stone_mineral', {
        color: pal.counter, roughness: 0.34, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.22
    });
    const matPad = makeMat('mat_bar_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_bar_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_bar_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#B8ECFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBottleA = makeMat('mat_bottle_a', 'cloth_accent', {
        color: pal.bottleA, roughness: 0.14, metalness: 0.15,
        emissive: pal.bottleA, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: pal.bottleA, dayEmissiveIntensity: 0.06, nightEmissive: pal.bottleA, nightEmissiveIntensity: 0.35
    });
    const matBottleB = makeMat('mat_bottle_b', 'cloth_accent', {
        color: pal.bottleB, roughness: 0.14, metalness: 0.15,
        emissive: pal.bottleB, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: pal.bottleB, dayEmissiveIntensity: 0.06, nightEmissive: pal.bottleB, nightEmissiveIntensity: 0.35
    });
    const matBottleC = makeMat('mat_bottle_c', 'cloth_accent', {
        color: pal.bottleC, roughness: 0.14, metalness: 0.15,
        emissive: pal.bottleC, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: pal.bottleC, dayEmissiveIntensity: 0.06, nightEmissive: pal.bottleC, nightEmissiveIntensity: 0.35
    });
    const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
        color: neonPrimaryHex, roughness: 0.12, metalness: 0.05,
        emissive: neonPrimaryHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.38,
        nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
        color: neonSecondaryHex, roughness: 0.12, metalness: 0.05,
        emissive: neonSecondaryHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: neonSecondaryHex, dayEmissiveIntensity: 0.32,
        nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 1.55
    });

    const plaqueDecalMat = makeCanvasDecal('mat_bar_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141522';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonPrimaryHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = neonSecondaryHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        const cx = w * 0.22, cy = h * 0.52;
        ctx.strokeStyle = neonSecondaryHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx - 38, cy - 36);
        ctx.lineTo(cx + 38, cy - 36);
        ctx.lineTo(cx, cy + 8);
        ctx.closePath();
        ctx.moveTo(cx, cy + 8);
        ctx.lineTo(cx, cy + 44);
        ctx.moveTo(cx - 24, cy + 44);
        ctx.lineTo(cx + 24, cy + 44);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NEON LOUNGE', w * 0.62, h * 0.42, w * 0.64);
        ctx.fillStyle = neonPrimaryHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CRAFT COCKTAILS', w * 0.62, h * 0.68, w * 0.62);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.25, metalness: 0.1,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const marqueeDecalMat = makeCanvasDecal('mat_bar_marquee_decal', (ctx, w, h) => {
        ctx.fillStyle = '#10121E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonPrimaryHex;
        ctx.lineWidth = 12;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = neonSecondaryHex;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('COCKTAIL BAR', w * 0.5, h * 0.46, w * 0.86);
        ctx.fillStyle = neonPrimaryHex;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('OPEN LATE  •  MIXOLOGY', w * 0.5, h * 0.78, w * 0.84);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.25,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_magenta;
        const g1 = rHex(applied.accentColor, p.neonPrimary);
        const g2 = p.neonSecondary;
        if (matByName.mat_bar_body) matByName.mat_bar_body.color.set(p.body);
        if (matByName.mat_bar_counter) matByName.mat_bar_counter.color.set(p.counter);
        if (matByName.mat_bar_pad) matByName.mat_bar_pad.color.set(p.pad);
        if (matByName.mat_bar_brass) matByName.mat_bar_brass.color.set(p.trim);
        if (matByName.mat_bar_dark_metal) matByName.mat_bar_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_bottle_a) {
            matByName.mat_bottle_a.color.set(p.bottleA);
            setDayEmissive(matByName.mat_bottle_a, p.bottleA, 0.06);
            setNightEmissive(matByName.mat_bottle_a, p.bottleA, 0.35);
        }
        if (matByName.mat_bottle_b) {
            matByName.mat_bottle_b.color.set(p.bottleB);
            setDayEmissive(matByName.mat_bottle_b, p.bottleB, 0.06);
            setNightEmissive(matByName.mat_bottle_b, p.bottleB, 0.35);
        }
        if (matByName.mat_bottle_c) {
            matByName.mat_bottle_c.color.set(p.bottleC);
            setDayEmissive(matByName.mat_bottle_c, p.bottleC, 0.06);
            setNightEmissive(matByName.mat_bottle_c, p.bottleC, 0.35);
        }
        if (matByName.mat_neon_primary) {
            matByName.mat_neon_primary.color.set(g1);
            setDayEmissive(matByName.mat_neon_primary, g1, 0.38);
            setNightEmissive(matByName.mat_neon_primary, g1, 1.75);
        }
        if (matByName.mat_neon_secondary) {
            matByName.mat_neon_secondary.color.set(g2);
            setDayEmissive(matByName.mat_neon_secondary, g2, 0.32);
            setNightEmissive(matByName.mat_neon_secondary, g2, 1.55);
        }
    });

    // 1. Plinth Base & Under-Bar Neon Toe-Kick Strip
    const plinthW = L.barW - 0.05 * S;
    const plinthD = L.barD - 0.06 * S;
    const plinthMesh = markNamedPart(makeMesh('bar_plinth_base', makeRoundedBox(plinthW, L.plinthH, plinthD, 0.014 * S, 2, smooth), matDarkMetal));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const toeNeon = markNamedPart(makeMesh('bar_toekick_neon_strip', makeRoundedBox(plinthW - 0.08 * S, 0.018 * S, 0.018 * S, 0.007 * S, 1, 2.4), matNeonSecondary, false));
    toeNeon.position.set(0, L.plinthH - 0.014 * S, plinthD * 0.5 + 0.008 * S);
    animGroup.add(toeNeon);

    // 2. Main Structural Cabinet Chassis (Split Around Rear Recessed Service Cavities)
    const bodyBotY = L.plinthH - 0.008 * S;
    const bodyH = L.workH - L.topThick - bodyBotY + 0.010 * S;
    const bodyCenterY = bodyBotY + bodyH * 0.5;
    const frontWallD = 0.24 * S;
    const frontCore = markNamedPart(makeMesh('bar_front_core', makeRoundedBox(L.barW, bodyH, frontWallD, 0.016 * S, 2, smooth), matBody));
    frontCore.position.set(0, bodyCenterY, L.barD * 0.5 - frontWallD * 0.5);
    animGroup.add(frontCore);

    const sideCheekW = 0.075 * S;
    const sideCheekD = L.barD - frontWallD + 0.02 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`bar_side_cheek_${tag}`, makeRoundedBox(sideCheekW, bodyH, sideCheekD, 0.012 * S, 2, smooth), matBody);
        cheek.position.set(sgn * (L.barW * 0.5 - sideCheekW * 0.5), bodyCenterY, -L.barD * 0.5 + sideCheekD * 0.5);
        animGroup.add(cheek);

        const sideTrim = makeMesh(`bar_side_trim_${tag}`, makeRecessedPanel(0.022 * S, bodyH - 0.08 * S, L.barD - 0.14 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBrass);
        sideTrim.position.set(sgn * (L.barW * 0.5 + 0.008 * S), bodyCenterY, 0);
        animGroup.add(sideTrim);
    }

    // Center divider pier & recessed rear bottle/storage cavities (zero BLIND_SEALED_DOOR)
    const innerSpanW = L.barW - sideCheekW * 2;
    const bayD = L.barD - frontWallD - 0.02 * S;
    const rearCavity = markNamedPart(makeMesh(
        'bar_rear_storage_cavity',
        makeRecessedPanel(innerSpanW + 0.016 * S, L.doorH, bayD, 0.024 * S, bayD * 0.82, 0.006 * S, { upAxis: '-z' }),
        matDarkMetal
    ));
    rearCavity.position.set(0, bodyBotY + L.doorH * 0.5, -L.barD * 0.5 + bayD * 0.5 + 0.012 * S);
    animGroup.add(rearCavity);

    const midShelf = makeMesh('bar_rear_inner_shelf', makeRoundedBox(innerSpanW - 0.04 * S, 0.020 * S, bayD * 0.70, 0.006 * S, 1, 2.5), matBody);
    midShelf.position.set(0, bodyBotY + L.doorH * 0.52, -L.barD * 0.5 + bayD * 0.48);
    animGroup.add(midShelf);

    const rearUpperApronH = bodyH - L.doorH + 0.012 * S;
    const rearApronY = bodyBotY + L.doorH + rearUpperApronH * 0.5 - 0.006 * S;
    const rearSideFillerW = Math.max(0.08 * S, (innerSpanW - L.drawerW - 0.04 * S) * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const filler = makeMesh(`bar_rear_apron_${tag}`, makeRoundedBox(rearSideFillerW, rearUpperApronH, bayD * 0.86, 0.008 * S, 1, 2.5), matBody);
        filler.position.set(sgn * (L.drawerW * 0.5 + rearSideFillerW * 0.5 + 0.012 * S), rearApronY, -L.barD * 0.5 + bayD * 0.45);
        animGroup.add(filler);
    }

    // Rear lower louver vent plate on -Z plinth for back_34 richness
    const rearVent = makeMesh('bar_rear_louver_plate', makeRecessedPanel(L.barW * 0.42, L.plinthH * 0.72, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matChrome);
    rearVent.position.set(0, L.plinthH * 0.5, -plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearVent);

    // 3. Front Hero Facade (+Z): Fluted Wainscoting Bays, Brass Ribs, Neon Plaque & Footrest Rail
    const bayCount = 3;
    const bayGap = 0.036 * S;
    const bayW = (L.barW - 0.14 * S - bayGap * (bayCount - 1)) / bayCount;
    const bayH = bodyH - 0.09 * S;
    let centerBayMesh = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = (i - 1) * (bayW + bayGap);
        const bay = markNamedPart(makeMesh(
            `bar_front_wainscot_${i + 1}`,
            makeRecessedPanel(bayW, bayH, 0.036 * S, 0.026 * S, 0.018 * S, 0.007 * S, { upAxis: '+z' }),
            matBody
        ));
        bay.position.set(bx, bodyCenterY, L.barD * 0.5 + 0.012 * S);
        animGroup.add(bay);
        if (i === 1) centerBayMesh = bay;

        if (i !== 1) {
            for (const rx of [-0.26, 0, 0.26]) {
                const rib = makeMesh(`bar_front_rib_${i + 1}_${rx}`, makeRoundedBox(0.014 * S, bayH - 0.08 * S, 0.014 * S, 0.005 * S, 1, 2.4), matBrass);
                rib.position.set(bx + rx * bayW, bodyCenterY, L.barD * 0.5 + 0.020 * S);
                animGroup.add(rib);
            }
        }
    }

    // Center Neon Emblem Plaque mounted strictly in front of center wainscoting via mountOnBounds
    const plaqueW = Math.min(bayW * 0.92, 0.46 * S);
    const plaqueH = Math.min(bayH * 0.54, 0.24 * S);
    const plaqueFrame = markNamedPart(makeMesh('bar_front_emblem_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('bar_front_emblem_decal', plaqueFrame, plaqueDecalMat, [plaqueW - 0.028 * S, plaqueH - 0.028 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Brass Guest Footrest Rail + Floor Stanchions + Wall Brackets
    const railY = 0.21 * S;
    const railZ = L.barD * 0.5 + 0.14 * S;
    const railHalfW = L.barW * 0.5 - 0.12 * S;
    const footRail = markNamedPart(makeMesh(
        'bar_brass_footrail',
        makeTaperedTube([[-railHalfW, railY, railZ], [0, railY, railZ], [railHalfW, railY, railZ]], L.rRail, 12, 10),
        matBrass
    ));
    animGroup.add(footRail);

    const stanchionXs = [-railHalfW * 0.88, 0, railHalfW * 0.88];
    for (const [idx, sx] of stanchionXs.entries()) {
        makeStrutBetween(`bar_footrail_post_${idx + 1}`, [sx, 0.0, railZ], [sx, railY, railZ], L.rRail * 0.78, matBrass, { parent: animGroup, embedA: 0.0, embedB: 0.010 * S });
        makeStrutBetween(`bar_footrail_brace_${idx + 1}`, [sx, railY, L.barD * 0.5 - 0.015 * S], [sx, railY, railZ], L.rRail * 0.72, matBrass, { parent: animGroup, embed: 0.012 * S });
        const footFlange = makeMesh(`bar_footrail_flange_${idx + 1}`, makeLatheProfile([[0, 0], [0.032 * S, 0], [0.028 * S, 0.014 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]], 10), matDarkMetal);
        footFlange.position.set(sx, 0, railZ);
        animGroup.add(footFlange);
    }

    // 4. Two-Tier Countertops: Lower Bartender Prep Deck (0.82m) + Raised Guest Serving Bar (0.98m)
    const prepTop = markNamedPart(makeMesh('bar_prep_countertop', makeRoundedBox(L.barW + 0.03 * S, L.topThick, L.barD + 0.03 * S, 0.016 * S, 2, smooth), matCounter));
    prepTop.position.set(0, L.workH - L.topThick * 0.5, 0);
    animGroup.add(prepTop);

    const riserH = L.serveH - L.workH - L.topThick + 0.012 * S;
    const riserZ = L.barD * 0.5 - 0.10 * S;
    const barRiser = makeMesh('bar_serving_riser', makeRoundedBox(L.barW - 0.04 * S, riserH, 0.14 * S, 0.012 * S, 2, smooth), matBody);
    barRiser.position.set(0, L.workH + riserH * 0.5 - 0.006 * S, riserZ);
    animGroup.add(barRiser);

    const serveZ = L.barD * 0.5 - L.serveDepth * 0.5 + L.overhangFront;
    const serveTop = markNamedPart(makeMesh('bar_serving_top', bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.08 * S, L.topThick, L.serveDepth, 0.018 * S, 2, smooth)), matCounter));
    serveTop.position.set(0, L.serveH - L.topThick * 0.5, serveZ);
    animGroup.add(serveTop);

    const padRail = markNamedPart(makeMesh('bar_padded_armrest', makeRoundedBox(L.barW + 0.04 * S, 0.028 * S, 0.068 * S, 0.012 * S, 2, 2.2), matPad));
    padRail.position.set(0, L.serveH + 0.010 * S, serveZ + L.serveDepth * 0.5 - 0.036 * S);
    animGroup.add(padRail);

    // Under-Lip Front Neon Accent Tube
    const underLipNeon = markNamedPart(makeMesh(
        'bar_underlip_neon_tube',
        makeTaperedTube([
            [-L.barW * 0.48, L.serveH - L.topThick - 0.010 * S, serveZ + L.serveDepth * 0.5 - 0.028 * S],
            [0, L.serveH - L.topThick - 0.010 * S, serveZ + L.serveDepth * 0.5 - 0.028 * S],
            [L.barW * 0.48, L.serveH - L.topThick - 0.010 * S, serveZ + L.serveDepth * 0.5 - 0.028 * S]
        ], 0.011 * S, 12, 8),
        matNeonPrimary, false
    ));
    animGroup.add(underLipNeon);

    // 5. Rear Articulated Hardware: Twin Outward-Swinging Service Doors (-Z) + Sliding Chill Drawer (-Z)
    const doorW = (innerSpanW - 0.024 * S) * 0.5;
    const doorHingeX = innerSpanW * 0.5 - 0.008 * S;
    const doorZ = -L.barD * 0.5 + 0.016 * S;
    const doorY = bodyBotY + L.doorH * 0.5;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const maxRad = 1.48;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * doorHingeX, doorY, doorZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 105] } : { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
            rot: [0, sgn * openAmount * maxRad, 0]
        });
        const leaf = makeMesh(
            `bar_rear_door_${side}`,
            makeRecessedPanel(doorW, L.doorH - 0.016 * S, 0.026 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
            matBody
        );
        leaf.position.set(-sgn * (doorW * 0.5), 0, -0.013 * S);
        const handle = makeMesh(`bar_rear_door_handle_${side}`, makeRoundedBox(0.018 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
        handle.position.set(-sgn * (doorW - 0.042 * S), 0.04 * S, -0.032 * S);
        doorOff.add(leaf, handle);
    }

    // Bartender Sliding Ice & Garnish Chill Drawer (prismatic_slide toward -Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chill_pivot', animGroup, [0, rearApronY, -L.barD * 0.5 + 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_chill_offset', {
        pos: [0, 0, -openAmount * L.drawerStroke]
    });
    const drawerTray = markNamedPart(makeMesh(
        'bar_chill_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matChrome
    ));
    drawerTray.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('bar_chill_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matBody);
    drawerFace.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('bar_chill_drawer_pull', makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerTray, drawerFace, drawerPull);

    // Chilled tins / ice blocks inside drawer
    for (const ix of [-0.11, 0, 0.11]) {
        const tin = makeMesh(`bar_chill_tin_${ix}`, makeRoundedBox(0.08 * S, 0.065 * S, 0.08 * S, 0.010 * S, 1, 2.4), matGlass);
        tin.position.set(ix * S, 0.008 * S, L.drawerD * 0.42);
        drawerOff.add(tin);
    }

    // 6. Hero Countertop Props: Backlit Bottle Riser (+X), Cocktail Shaker & Martinis (Center), Draft Tap Tower (-X)
    const bottleGeoTall = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.16 * S], [0.030 * S, 0.21 * S],
        [0.014 * S, 0.24 * S], [0.014 * S, 0.30 * S], [0.017 * S, 0.31 * S], [0, 0.31 * S]
    ], 12);
    const bottleGeoSquat = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.11 * S], [0.034 * S, 0.16 * S],
        [0.015 * S, 0.19 * S], [0.015 * S, 0.24 * S], [0.018 * S, 0.25 * S], [0, 0.25 * S]
    ], 12);
    const martiniBowlGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.032 * S, 0.008 * S], [0.006 * S, 0.012 * S],
        [0.005 * S, 0.092 * S], [0.052 * S, 0.155 * S], [0.048 * S, 0.158 * S],
        [0.008 * S, 0.098 * S], [0, 0.098 * S]
    ], 14);
    const martiniLiqGeo = makeLatheProfile([
        [0, 0.102 * S], [0.042 * S, 0.144 * S], [0, 0.144 * S]
    ], 12);

    // Backlit Stepped Bottle Riser on left side (+X) of prep deck
    const riserX = L.barW * 0.27;
    const riserZPos = -0.10 * S;
    const bottleRiser = markNamedPart(makeMesh('bar_bottle_riser', makeRoundedBox(0.46 * S, 0.042 * S, 0.22 * S, 0.010 * S, 2, 2.5), matDarkMetal));
    bottleRiser.position.set(riserX, L.workH + 0.021 * S, riserZPos);
    const riserGlowStrip = makeMesh('bar_bottle_riser_glow', makeRoundedBox(0.40 * S, 0.010 * S, 0.16 * S, 0.004 * S, 1, 2.4), matNeonSecondary, false);
    riserGlowStrip.position.set(riserX, L.workH + 0.045 * S, riserZPos);
    animGroup.add(bottleRiser, riserGlowStrip);

    const bottleSpecs = [
        { dx: -0.15, dz: -0.02, mat: matBottleA, tall: true },
        { dx: -0.05, dz: 0.02, mat: matBottleB, tall: false },
        { dx: 0.05, dz: -0.02, mat: matBottleC, tall: true },
        { dx: 0.15, dz: 0.01, mat: matBottleA, tall: false }
    ];
    for (const [idx, bs] of bottleSpecs.entries()) {
        const b = makeMesh(`bar_liquor_bottle_${idx + 1}`, bs.tall ? bottleGeoTall : bottleGeoSquat, bs.mat);
        b.position.set(riserX + bs.dx * S, L.workH + 0.048 * S, riserZPos + bs.dz * S);
        b.rotation.y = (rand() - 0.5) * 0.4;
        animGroup.add(b);
    }

    // Center Stainless Cocktail Shaker + 2 Martini Glasses on Raised Serving Top
    const shakerGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.044 * S, 0.13 * S], [0.040 * S, 0.165 * S],
        [0.022 * S, 0.205 * S], [0.020 * S, 0.23 * S], [0, 0.23 * S]
    ], 14);
    const shaker = markNamedPart(makeMesh('bar_cocktail_shaker', shakerGeo, matChrome));
    shaker.position.set(-0.08 * S, L.serveH - 0.002 * S, serveZ - 0.02 * S);
    animGroup.add(shaker);
    shakerGeo.dispose();

    const glassPositions = [
        { x: 0.12 * S, z: serveZ + 0.01 * S, mat: matBottleB },
        { x: 0.25 * S, z: serveZ - 0.03 * S, mat: matBottleA }
    ];
    for (const [idx, gp] of glassPositions.entries()) {
        const gGroup = makeGroup(`bar_martini_${idx + 1}`);
        const glassMesh = makeMesh(`bar_martini_glass_${idx + 1}`, martiniBowlGeo, matGlass, false);
        const liqMesh = makeMesh(`bar_martini_liquid_${idx + 1}`, martiniLiqGeo, gp.mat);
        gGroup.add(glassMesh, liqMesh);
        gGroup.position.set(gp.x, L.serveH - 0.002 * S, gp.z);
        animGroup.add(gGroup);
    }

    // Asymmetric Hero Focal (-X): Chrome Draft Tap Tower + Recessed Drip Tray
    const tapX = -L.barW * 0.30;
    const tapZ = serveZ - 0.01 * S;
    const dripTray = markNamedPart(makeMesh('bar_draft_drip_tray', makeRecessedPanel(0.24 * S, 0.024 * S, 0.15 * S, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }), matChrome));
    dripTray.position.set(tapX, L.serveH + 0.010 * S, tapZ + 0.04 * S);
    const tapColumn = markNamedPart(makeMesh('bar_draft_tower_col', makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.050 * S, 0.028 * S], [0.036 * S, 0.042 * S],
        [0.036 * S, 0.30 * S], [0.044 * S, 0.32 * S], [0.040 * S, 0.34 * S], [0, 0.34 * S]
    ], 14), matChrome));
    tapColumn.position.set(tapX, L.serveH - 0.004 * S, tapZ - 0.04 * S);
    animGroup.add(dripTray, tapColumn);

    for (const [idx, tx] of [-0.032, 0.032].entries()) {
        const spout = makeMesh(`bar_draft_spout_${idx + 1}`, makeTaperedTube([
            [tapX + tx * S, L.serveH + 0.27 * S, tapZ - 0.02 * S],
            [tapX + tx * S, L.serveH + 0.27 * S, tapZ + 0.045 * S],
            [tapX + tx * S, L.serveH + 0.22 * S, tapZ + 0.052 * S]
        ], [0.011 * S, 0.010 * S, 0.008 * S], 10, 8), matBrass);
        const handle = makeMesh(`bar_draft_handle_${idx + 1}`, makeTaperedTube([
            [tapX + tx * S, L.serveH + 0.28 * S, tapZ + 0.030 * S],
            [tapX + tx * S, L.serveH + 0.42 * S, tapZ + 0.012 * S]
        ], [0.008 * S, 0.016 * S], 8, 8), idx === 0 ? matNeonPrimary : matNeonSecondary);
        animGroup.add(spout, handle);
    }

    // 7. Optional Overhead Neon Marquee Canopy & Hanging Stemware Rack (Structure Knob)
    let canopyGroup = null;
    if (hasOverheadRack) {
        canopyGroup = makeGroup('bar_overhead_canopy_group');
        animGroup.add(canopyGroup);

        const colX = L.barW * 0.5 - 0.085 * S;
        const colZ = riserZ;
        const colBotY = L.serveH - 0.03 * S;
        const colTopY = L.canopyH;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const col = markNamedPart(makeMesh(
                `bar_canopy_post_${tag}`,
                makeLatheProfile([
                    [0, 0], [L.rColumn * 1.65, 0], [L.rColumn * 1.45, 0.035 * S],
                    [L.rColumn, 0.05 * S], [L.rColumn, colTopY - colBotY], [0, colTopY - colBotY]
                ], 12),
                matDarkMetal
            ));
            col.position.set(sgn * colX, colBotY, colZ);
            canopyGroup.add(col);
        }

        const beamMesh = markNamedPart(makeMesh('bar_canopy_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.06 * S, L.canopyBeamH, L.canopyD, 0.018 * S, 2, smooth)), matDarkMetal));
        beamMesh.position.set(0, L.canopyH, colZ);
        canopyGroup.add(beamMesh);

        // Underside hanging brass stemware rails + inverted cocktail glasses
        const rackY = L.canopyH - L.canopyBeamH * 0.5 - 0.032 * S;
        for (const rz of [-0.07 * S, 0.07 * S]) {
            makeStrutBetween(`bar_stemware_rail_${rz > 0 ? 'f' : 'b'}`, [-colX + 0.08 * S, rackY, colZ + rz], [colX - 0.08 * S, rackY, colZ + rz], 0.008 * S, matBrass, { parent: canopyGroup });
        }
        const hangCount = widthSpan >= 1.8 ? 4 : 3;
        const hangSpan = (colX - 0.24 * S) * 2;
        for (let i = 0; i < hangCount; i++) {
            const u = hangCount > 1 ? i / (hangCount - 1) - 0.5 : 0;
            const hg = makeMesh(`bar_hanging_glass_${i + 1}`, martiniBowlGeo, matGlass, false);
            hg.rotation.x = Math.PI;
            hg.position.set(u * hangSpan, rackY + 0.008 * S, colZ);
            canopyGroup.add(hg);
        }

        // Top Neon Marquee Lightbox + Front Decal + 3D Neon Rim Tube
        const signW = Math.min(L.barW * 0.68, 1.18 * S);
        const signH = 0.34 * S;
        const signD = 0.09 * S;
        const signBox = markNamedPart(makeMesh('bar_marquee_lightbox', makeRoundedBox(signW, signH, signD, 0.016 * S, 2, 2.5), matDarkMetal));
        signBox.position.set(0, L.canopyH + L.canopyBeamH * 0.5 + signH * 0.5 - 0.008 * S, colZ + 0.04 * S);
        canopyGroup.add(signBox);

        mountSurfaceDecal('bar_marquee_front_decal', signBox, marqueeDecalMat, [signW - 0.04 * S, signH - 0.04 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        const signRearPanel = makeMesh('bar_marquee_rear_panel', makeRecessedPanel(signW - 0.08 * S, signH - 0.08 * S, 0.016 * S, 0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }), matBrass);
        signRearPanel.position.set(0, signBox.position.y, signBox.position.z - signD * 0.5 - 0.004 * S);
        canopyGroup.add(signRearPanel);

        const topNeonTube = makeMesh(
            'bar_marquee_top_neon',
            makeTaperedTube([
                [-signW * 0.46, signBox.position.y + signH * 0.5 + 0.016 * S, signBox.position.z],
                [0, signBox.position.y + signH * 0.5 + 0.016 * S, signBox.position.z],
                [signW * 0.46, signBox.position.y + signH * 0.5 + 0.016 * S, signBox.position.z]
            ], 0.012 * S, 10, 8),
            matNeonPrimary, false
        );
        canopyGroup.add(topNeonTube);
    }

    bottleGeoTall.dispose();
    bottleGeoSquat.dispose();
    martiniBowlGeo.dispose();
    martiniLiqGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.workH, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-0.12 * S, L.serveH, serveZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [0.34 * S, L.serveH, serveZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasOverheadRack ? L.canopyH + L.canopyBeamH * 0.5 : L.serveH, hasOverheadRack ? riserZ : serveZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, frontCore, prepTop, serveTop, footRail], { name: 'col_bar_counter', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (canopyGroup) {
        addAutoCollider(canopyGroup, { name: 'col_bar_canopy', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}