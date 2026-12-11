// Asset: artisan_cheval_mirror | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'artisan_cheval_mirror',
    name: 'Artisan Cheval Mirror',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['standing_mirror', 'tilting_frame', 'openable_drawer', 'surface_placement'],
    sceneTags: ['mirror', 'cheval', 'vanity', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'walnut_brass',
            options: ['walnut_brass', 'cream_gold', 'obsidian_rose']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        mirrorWidth: { type: 'number', group: 'proportion', default: 0.70, min: 0.55, max: 0.90, step: 0.05 },
        hasVanityLights: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Artisan Cheval',
            values: {
                colorway: 'walnut_brass',
                accentColor: '',
                mirrorWidth: 0.70,
                hasVanityLights: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Cream Mirror',
            values: {
                colorway: 'cream_gold',
                accentColor: '',
                mirrorWidth: 0.55,
                hasVanityLights: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Dressing Mirror',
            values: {
                colorway: 'obsidian_rose',
                accentColor: '',
                mirrorWidth: 0.90,
                hasVanityLights: true,
                openAmount: 0.6,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Evening Vanity Glow',
            values: {
                colorway: 'walnut_brass',
                accentColor: '#FF9E2C',
                mirrorWidth: 0.75,
                hasVanityLights: true,
                openAmount: 0.4,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Minimalist Cream Studio',
            values: {
                colorway: 'cream_gold',
                accentColor: '#FFD57A',
                mirrorWidth: 0.80,
                hasVanityLights: false,
                openAmount: 0.2,
                nightMode: false,
                scale: 0.95
            }
        }
    },
    relatedAssets: ['artisan_vanity_stool', 'artisan_wardrobe_cabinet', 'brass_coat_stand', 'cozy_bedside_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'cream_gold', 'obsidian_rose'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mirrorWidth = clamp(options.mirrorWidth, 0.55, 0.90, 0.70);
    const hasVanityLights = options.hasVanityLights !== undefined ? Boolean(options.hasVanityLights) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mirrorWidth, hasVanityLights, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#7A4F2B',
            woodDark: '#5A371C',
            brass: '#D4A24C',
            velvet: '#3A584E',
            ceramic: '#FFF6E5',
            glass: '#CFE6F5',
            glow: '#FF9E2C'
        },
        cream_gold: {
            wood: '#E8DAC2',
            woodDark: '#C4B090',
            brass: '#E0B85A',
            velvet: '#C96A76',
            ceramic: '#F4C6A8',
            glass: '#D8ECF8',
            glow: '#FFF0A8'
        },
        obsidian_rose: {
            wood: '#333842',
            woodDark: '#23272F',
            brass: '#D89B82',
            velvet: '#5B3A5E',
            ceramic: '#E8D5C8',
            glass: '#BBD6EC',
            glow: '#FF8A80'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const frameW = mirrorWidth * S;
    const postGap = 0.052 * S;
    const postX = frameW * 0.5 + postGap;
    const cabW = postX * 2.0 - 0.02 * S;
    const cabH = 0.145 * S;
    const cabD = 0.34 * S;
    const cabBotY = 0.135 * S;

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.4,
        frameW,
        frameH: 1.36 * S,
        frameD: 0.068 * S,
        frameBorder: 0.062 * S,
        postGap,
        postX,
        postBotY: 0.11 * S,
        postTopY: 1.24 * S,
        hingeY: 1.02 * S,
        frameOffsetY: 0.06 * S,
        footHalfLen: 0.28 * S,
        footThick: 0.062 * S,
        cabW,
        cabH,
        cabD,
        cabBotY,
        cabTopY: cabBotY + cabH,
        drawerW: cabW - 0.068 * S,
        drawerH: cabH - 0.044 * S,
        drawerD: cabD - 0.055 * S,
        drawerStroke: 0.24 * S,
        rPost: 0.028 * S,
        rKnob: 0.036 * S,
        rBulb: 0.022 * S,
        hasVanityLights
    });

    const matWood = makeMat('mat_mirror_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_mirror_wood_dark', 'secondary_trim', {
        color: pal.woodDark,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matBrass = makeMat('mat_mirror_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_mirror_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_mirror_ceramic', 'primary_surface', {
        color: pal.ceramic,
        roughness: 0.42,
        metalness: 0.04
    });
    const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.55,
        hdrMetalness: 0.92,
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.04
    });
    const matGlow = makeMat('mat_mirror_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMirrorDecal = makeCanvasDecal('mat_mirror_sheen', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0.0, 'rgba(255,255,255,0.42)');
        grad.addColorStop(0.28, 'rgba(220,242,255,0.12)');
        grad.addColorStop(0.55, 'rgba(255,255,255,0.0)');
        grad.addColorStop(0.82, 'rgba(205,232,252,0.18)');
        grad.addColorStop(1.0, 'rgba(255,255,255,0.30)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.34)';
        ctx.beginPath();
        ctx.moveTo(w * 0.12, 0);
        ctx.lineTo(w * 0.30, 0);
        ctx.lineTo(0, h * 0.46);
        ctx.lineTo(0, h * 0.24);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(255,255,255,0.20)';
        ctx.beginPath();
        ctx.moveTo(w * 0.36, 0);
        ctx.lineTo(w * 0.44, 0);
        ctx.lineTo(0, h * 0.62);
        ctx.lineTo(0, h * 0.54);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(218,176,92,0.75)';
        ctx.lineWidth = Math.max(3, w * 0.012);
        const m = w * 0.055;
        ctx.strokeRect(m, m, w - m * 2, h - m * 2);

        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        const drawStar = (cx, cy, r) => {
            ctx.beginPath();
            ctx.moveTo(cx, cy - r);
            ctx.quadraticCurveTo(cx, cy, cx + r, cy);
            ctx.quadraticCurveTo(cx, cy, cx, cy + r);
            ctx.quadraticCurveTo(cx, cy, cx - r, cy);
            ctx.quadraticCurveTo(cx, cy, cx, cy - r);
            ctx.fill();
        };
        drawStar(w * 0.24, h * 0.20, w * 0.045);
        drawStar(w * 0.78, h * 0.72, w * 0.032);
        ctx.restore();
    }, { width: 256, height: 512, roughness: 0.10, metalness: 0.20, transparent: true });

    const matPlaqueDecal = makeCanvasDecal('mat_mirror_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3C2A1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B85E';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F7DC9C';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER CHEVAL', w * 0.5, h * 0.38, w * 0.82);
        ctx.font = '18px Georgia, serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('NO. 1894 · HANDCRAFTED', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mirror_wood) matByName.mat_mirror_wood.color.set(p.wood);
        if (matByName.mat_mirror_wood_dark) matByName.mat_mirror_wood_dark.color.set(p.woodDark);
        if (matByName.mat_mirror_brass) matByName.mat_mirror_brass.color.set(p.brass);
        if (matByName.mat_mirror_velvet) matByName.mat_mirror_velvet.color.set(p.velvet);
        if (matByName.mat_mirror_ceramic) matByName.mat_mirror_ceramic.color.set(p.ceramic);
        if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.glass);
        if (matByName.mat_mirror_glow) {
            matByName.mat_mirror_glow.color.set(g);
            setDayEmissive(matByName.mat_mirror_glow, g, 0.28);
            setNightEmissive(matByName.mat_mirror_glow, g, 1.55);
        }
    });

    // --- 1. Trestle Feet & Upright Turned Posts ---
    const footPts = [
        [-L.footHalfLen, 0.014 * S],
        [-L.footHalfLen + 0.05 * S, 0.014 * S],
        [-L.footHalfLen * 0.48, 0.068 * S],
        [0, 0.088 * S],
        [L.footHalfLen * 0.48, 0.068 * S],
        [L.footHalfLen - 0.05 * S, 0.014 * S],
        [L.footHalfLen, 0.014 * S],
        [L.footHalfLen - 0.01 * S, 0.058 * S],
        [L.footHalfLen * 0.42, 0.125 * S],
        [0.052 * S, 0.148 * S],
        [-0.052 * S, 0.148 * S],
        [-L.footHalfLen * 0.42, 0.125 * S],
        [-L.footHalfLen + 0.01 * S, 0.058 * S]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(footPts, L.footThick, 0.008 * S, {
        axis: 'x',
        cornerRadius: 0.012 * S,
        bevelSegments: 2
    }));

    const postLen = L.postTopY - L.postBotY;
    const postGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.25, 0],
        [L.rPost * 1.25, 0.08 * S],
        [L.rPost * 1.05, 0.14 * S],
        [L.rPost * 0.92, 0.24 * S],
        [L.rPost * 1.12, 0.28 * S],
        [L.rPost * 0.90, 0.32 * S],
        [L.rPost * 0.86, postLen - 0.24 * S],
        [L.rPost * 1.15, postLen - 0.18 * S],
        [L.rPost * 0.96, postLen - 0.12 * S],
        [L.rPost * 0.92, postLen],
        [0, postLen]
    ], 14);

    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.15, 0],
        [L.rPost * 1.22, 0.018 * S],
        [L.rPost * 0.82, 0.036 * S],
        [L.rPost * 1.18, 0.068 * S],
        [L.rPost * 0.92, 0.105 * S],
        [L.rPost * 0.28, 0.132 * S],
        [0, 0.142 * S]
    ], 14);

    const glideGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.028 * S, 0.014 * S],
        [0.022 * S, 0.022 * S],
        [0, 0.022 * S]
    ], 10);

    const knobGeo = makeLatheProfile([
        [0, 0],
        [L.rKnob * 0.55, 0],
        [L.rKnob * 0.62, 0.018 * S],
        [L.rKnob * 1.05, 0.030 * S],
        [L.rKnob * 1.02, 0.048 * S],
        [L.rKnob * 0.55, 0.060 * S],
        [0, 0.064 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const foot = markNamedPart(makeMesh(`trestle_foot_${tag}`, footGeo, matWood));
        foot.position.set(px, 0, 0);
        animGroup.add(foot);

        for (const sz of [-1, 1]) {
            const glide = makeMesh(`foot_glide_${tag}_${sz > 0 ? 'f' : 'b'}`, glideGeo, matBrass);
            glide.position.set(px, 0, sz * (L.footHalfLen - 0.032 * S));
            animGroup.add(glide);
        }

        const post = markNamedPart(makeMesh(`trestle_post_${tag}`, postGeo, matWood));
        post.position.set(px, L.postBotY, 0);
        animGroup.add(post);

        const finial = markNamedPart(makeMesh(`post_finial_${tag}`, finialGeo, matBrass));
        finial.position.set(px, L.postTopY - 0.008 * S, 0);
        animGroup.add(finial);

        const collar = makeMesh(`trunnion_collar_${tag}`, makeRoundedBox(L.rPost * 2.3, 0.072 * S, L.rPost * 2.3, 0.012 * S, 2, 2.4), matBrass);
        collar.position.set(px, L.hingeY, 0);
        animGroup.add(collar);

        const knob = markNamedPart(makeMesh(`trunnion_knob_${tag}`, knobGeo, matBrass));
        knob.position.set(px + sgn * (L.rPost * 0.95), L.hingeY, 0);
        knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(knob);

        makeStrutBetween(
            `trunnion_axle_${tag}`,
            [px, L.hingeY, 0],
            [sgn * (L.frameW * 0.5 - 0.015 * S), L.hingeY, 0],
            0.014 * S,
            matBrass,
            { parent: animGroup, embed: 0.018 * S }
        );
    }
    footGeo.dispose();
    postGeo.dispose();
    finialGeo.dispose();
    glideGeo.dispose();
    knobGeo.dispose();

    // --- 2. Base Recessed Accessory Cabinet & Sliding Drawer ---
    const cabY = L.cabBotY + L.cabH * 0.5;
    const baseCab = markNamedPart(makeMesh(
        'base_drawer_housing',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.024 * S, L.cabD * 0.78, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    baseCab.position.set(0, cabY, 0);
    animGroup.add(baseCab);

    const baseTopCap = makeMesh(
        'base_shelf_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, 0.022 * S, L.cabD + 0.024 * S, 0.008 * S, 2, L.smoothness)),
        matWoodDark
    );
    baseTopCap.position.set(0, L.cabTopY + 0.004 * S, 0);
    animGroup.add(baseTopCap);

    const rearPanel = makeMesh(
        'base_rear_wainscot',
        makeRecessedPanel(L.cabW - 0.04 * S, L.cabH - 0.02 * S, 0.024 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matWoodDark
    );
    rearPanel.position.set(0, cabY, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(rearPanel);

    makeStrutBetween(
        'base_lower_stretcher',
        [-L.postX, 0.095 * S, 0],
        [L.postX, 0.095 * S, 0],
        0.018 * S,
        matWoodDark,
        { parent: animGroup, embed: 0.02 * S }
    );

    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_base_pivot',
        animGroup,
        [0, cabY, L.cabD * 0.5 - 0.018 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'base_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerLiner = makeMesh(
        'drawer_velvet_liner',
        makeRoundedBox(L.drawerW - 0.044 * S, 0.012 * S, L.drawerD - 0.044 * S, 0.004 * S, 1, 2.4),
        matVelvet
    );
    drawerLiner.position.set(0, -L.drawerH * 0.30, -L.drawerD * 0.5);

    const ringCushion = makeMesh(
        'drawer_ring_cushion',
        makeRoundedBox(0.11 * S, 0.032 * S, 0.08 * S, 0.014 * S, 2, 2.2),
        matVelvet
    );
    ringCushion.position.set(-L.drawerW * 0.22, -L.drawerH * 0.14, -L.drawerD * 0.42);

    const drawerFront = makeMesh(
        'base_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, L.smoothness)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const pullPlate = makeMesh(
        'drawer_pull_plate',
        makeRoundedBox(0.11 * S, 0.030 * S, 0.012 * S, 0.005 * S, 1, 2.4),
        matBrass
    );
    pullPlate.position.set(0, 0, 0.024 * S);

    const pullBar = makeMesh(
        'drawer_pull_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.016 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    pullBar.position.set(0, 0, 0.036 * S);
    drawerOff.add(drawerBox, drawerLiner, ringCushion, drawerFront, pullPlate, pullBar);

    // Asymmetric Artisan Accents on Base Shelf Ledge
    const trayGeo = makeLatheProfile([
        [0, 0],
        [0.058 * S, 0],
        [0.068 * S, 0.016 * S],
        [0.058 * S, 0.018 * S],
        [0.048 * S, 0.008 * S],
        [0, 0.008 * S]
    ], 16);
    const trinketTray = makeMesh('shelf_trinket_tray', trayGeo, matCeramic);
    trinketTray.position.set(-L.cabW * 0.30, L.cabTopY + 0.012 * S, 0.03 * S);
    animGroup.add(trinketTray);
    trayGeo.dispose();

    const bottleGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.034 * S, 0.024 * S],
        [0.032 * S, 0.062 * S],
        [0.014 * S, 0.076 * S],
        [0.014 * S, 0.092 * S],
        [0, 0.092 * S]
    ], 14);
    const perfumeBottle = makeMesh('shelf_perfume_bottle', bottleGeo, matGlass);
    perfumeBottle.position.set(L.cabW * 0.28, L.cabTopY + 0.012 * S, 0.02 * S);
    perfumeBottle.rotation.y = 0.22;
    const perfumeCap = makeMesh('shelf_perfume_cap', makeRoundedBox(0.026 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.4), matBrass);
    perfumeCap.position.set(L.cabW * 0.28, L.cabTopY + 0.108 * S, 0.02 * S);
    animGroup.add(perfumeBottle, perfumeCap);
    bottleGeo.dispose();

    // --- 3. Tilting Mirror Frame Assembly ---
    const mirrorTiltPivot = markNamedPart(mountPivotAtLocal(
        'mirror_tilt_pivot',
        animGroup,
        [0, L.hingeY, 0],
        {
            role: 'mirror_tilt',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-22, 18] },
            defaultOpenRatio: openAmount
        }
    ));
    const mirrorTiltOff = makeOffsetGroup(mirrorTiltPivot, 'mirror_tilt_offset', {
        rot: [-openAmount * 0.28, 0, 0]
    });

    const mirrorFrame = markNamedPart(makeMesh(
        'mirror_outer_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.frameW, L.frameH, L.frameD, L.frameBorder, 0.028 * S, 0.010 * S, { upAxis: '+z' })),
        matWood
    ));
    mirrorFrame.position.set(0, L.frameOffsetY, 0);
    mirrorTiltOff.add(mirrorFrame);

    const glassW = L.frameW - L.frameBorder * 2.0 + 0.006 * S;
    const glassH = L.frameH - L.frameBorder * 2.0 + 0.006 * S;
    const mirrorGlass = markNamedPart(makeMesh(
        'mirror_glass_pane',
        makeRoundedBox(glassW, glassH, 0.012 * S, 0.003 * S, 1, 2.5),
        matGlass
    ));
    mirrorGlass.position.set(0, L.frameOffsetY, L.frameD * 0.5 - 0.018 * S);
    mirrorTiltOff.add(mirrorGlass);

    mountSurfaceDecal('mirror_reflection_sheen', mirrorGlass, matMirrorDecal, [glassW * 0.94, glassH * 0.94], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // Sculpted Arched Pediment Crown
    const crestHalfW = L.frameW * 0.42;
    const crestPts = [
        [-crestHalfW, 0],
        [crestHalfW, 0],
        [crestHalfW * 0.86, 0.042 * S],
        [crestHalfW * 0.48, 0.078 * S],
        [0, 0.098 * S],
        [-crestHalfW * 0.48, 0.078 * S],
        [-crestHalfW * 0.86, 0.042 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.frameD * 0.78, 0.008 * S, {
        axis: 'z',
        cornerRadius: 0.014 * S,
        bevelSegments: 2
    }));
    const mirrorCrest = markNamedPart(makeMesh('mirror_crown_crest', crestGeo, matWoodDark));
    mirrorCrest.position.set(0, L.frameOffsetY + L.frameH * 0.5 - 0.010 * S, 0);
    mirrorTiltOff.add(mirrorCrest);
    crestGeo.dispose();

    const emblemGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.038 * S, 0.010 * S],
        [0.022 * S, 0.018 * S],
        [0, 0.020 * S]
    ], 14);
    const crownEmblem = makeMesh('mirror_crown_emblem', emblemGeo, matBrass);
    crownEmblem.rotation.x = Math.PI * 0.5;
    crownEmblem.position.set(0, L.frameOffsetY + L.frameH * 0.5 + 0.036 * S, L.frameD * 0.36);
    mirrorTiltOff.add(crownEmblem);
    emblemGeo.dispose();

    // 4 Chunky Brass Corner Brackets
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
            const corner = makeMesh(
                `frame_corner_brass_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.frameD + 0.014 * S, 0.010 * S, 2, 2.4)),
                matBrass
            );
            corner.position.set(
                sx * (L.frameW * 0.5 - 0.026 * S),
                L.frameOffsetY + sy * (L.frameH * 0.5 - 0.026 * S),
                0
            );
            mirrorTiltOff.add(corner);
        }
    }

    // Back-3/4 Polish: Recessed Rear Backing, Battens, Brass Turn-Buttons & Maker's Plaque
    const backPanel = markNamedPart(makeMesh(
        'mirror_back_panel',
        makeRecessedPanel(L.frameW - 0.06 * S, L.frameH - 0.06 * S, 0.018 * S, 0.035 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    backPanel.position.set(0, L.frameOffsetY, -L.frameD * 0.5 - 0.003 * S);
    mirrorTiltOff.add(backPanel);

    for (const sy of [-1, 1]) {
        const batten = makeMesh(
            `mirror_back_batten_${sy > 0 ? 'top' : 'bot'}`,
            makeRoundedBox(L.frameW - 0.10 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        batten.position.set(0, L.frameOffsetY + sy * (L.frameH * 0.28), -L.frameD * 0.5 - 0.012 * S);
        mirrorTiltOff.add(batten);

        for (const sx of [-1, 1]) {
            const clip = makeMesh(
                `mirror_back_clip_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                makeRoundedBox(0.028 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4),
                matBrass
            );
            clip.position.set(
                sx * (L.frameW * 0.5 - 0.055 * S),
                L.frameOffsetY + sy * (L.frameH * 0.16),
                -L.frameD * 0.5 - 0.010 * S
            );
            mirrorTiltOff.add(clip);
        }
    }

    const makerPlaque = makeMesh(
        'mirror_maker_plaque',
        makeRoundedBox(0.16 * S, 0.072 * S, 0.010 * S, 0.003 * S, 1, 2.4),
        matBrass
    );
    mountOnBounds(makerPlaque, backPanel, '-z', 0.002 * S, [0, 0.04 * S, 0], mirrorTiltOff);
    mountSurfaceDecal('mirror_maker_plaque_text', makerPlaque, matPlaqueDecal, [0.142 * S, 0.058 * S], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    // --- 4. Optional Artisan Vanity Sconce Lights (`hasVanityLights` structure knob) ---
    if (L.hasVanityLights) {
        const sconceGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.024 * S, 0.010 * S],
            [0.014 * S, 0.022 * S],
            [0.016 * S, 0.030 * S],
            [0, 0.030 * S]
        ], 10);
        const bulbGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);

        const lightAnchors = [
            [-L.frameW * 0.24, L.frameOffsetY + L.frameH * 0.5 - 0.032 * S],
            [L.frameW * 0.24, L.frameOffsetY + L.frameH * 0.5 - 0.032 * S],
            [-L.frameW * 0.5 + 0.032 * S, L.frameOffsetY + L.frameH * 0.24],
            [L.frameW * 0.5 - 0.032 * S, L.frameOffsetY + L.frameH * 0.24],
            [-L.frameW * 0.5 + 0.032 * S, L.frameOffsetY - L.frameH * 0.04],
            [L.frameW * 0.5 - 0.032 * S, L.frameOffsetY - L.frameH * 0.04]
        ];

        lightAnchors.forEach(([lx, ly], idx) => {
            const sconce = makeMesh(`vanity_sconce_${idx + 1}`, sconceGeo, matBrass);
            sconce.rotation.x = Math.PI * 0.5;
            sconce.position.set(lx, ly, L.frameD * 0.5 - 0.004 * S);

            const bulb = makeMesh(`vanity_bulb_${idx + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, ly, L.frameD * 0.5 + 0.032 * S);
            mirrorTiltOff.add(sconce, bulb);
        });

        const crownFinialGeo = makeLatheProfile([
            [0, 0],
            [0.020 * S, 0],
            [0.024 * S, 0.024 * S],
            [0.012 * S, 0.056 * S],
            [0, 0.072 * S]
        ], 10);
        const crownFinial = makeMesh('mirror_crown_finial', crownFinialGeo, matBrass);
        crownFinial.position.set(0, L.frameOffsetY + L.frameH * 0.5 + 0.082 * S, 0);
        mirrorTiltOff.add(crownFinial);

        sconceGeo.dispose();
        bulbGeo.dispose();
        crownFinialGeo.dispose();
    }

    // --- 5. Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.cabTopY + 0.015 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', mirrorTiltOff, [0, L.frameOffsetY + L.frameH * 0.5 + 0.095 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([baseCab, baseTopCap], {
        name: 'col_mirror_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });
    addAutoCollider(mirrorFrame, {
        name: 'col_mirror_frame',
        type: 'box',
        parentNode: mirrorTiltPivot,
        layer: 'prop'
    });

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