// Asset: cafe_service_bar | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi artisan cafe service bar with recessed wainscoting, brass footrail,
// glass pastry vitrine, espresso & POS stations, optional overhead menu gantry, and rear hinged/sliding storage.

export const meta = {
    id: 'cafe_service_bar',
    name: 'Cafe Service Bar',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['service_counter', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cafe', 'coffee', 'bar', 'counter', 'retail', 'shop', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'espresso_walnut',
            options: ['espresso_walnut', 'nordic_oat', 'mint_patisserie']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        hasOverheadMenu: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Espresso Walnut Bar',
            values: {
                colorway: 'espresso_walnut',
                accentColor: '',
                widthSpan: 1.80,
                hasOverheadMenu: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Oat Counter',
            values: {
                colorway: 'nordic_oat',
                accentColor: '',
                widthSpan: 1.50,
                hasOverheadMenu: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Grand Open Barista',
            values: {
                colorway: 'espresso_walnut',
                accentColor: '',
                widthSpan: 2.10,
                hasOverheadMenu: true,
                openAmount: 0.8,
                nightMode: false,
                scale: 1.10
            }
        },
        night_or_state: {
            label: 'Evening Cafe Glow',
            values: {
                colorway: 'espresso_walnut',
                accentColor: '#FF9E2C',
                widthSpan: 1.95,
                hasOverheadMenu: true,
                openAmount: 0.4,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Open Mint Patisserie',
            values: {
                colorway: 'mint_patisserie',
                accentColor: '#FF8A80',
                widthSpan: 1.80,
                hasOverheadMenu: false,
                openAmount: 0.2,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['artisan_espresso_cart', 'bistro_high_stool', 'bakery_display_rack', 'cafe_pavement_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_walnut', 'nordic_oat', 'mint_patisserie'], 'espresso_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const hasOverheadMenu = options.hasOverheadMenu !== undefined ? Boolean(options.hasOverheadMenu) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadMenu, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        espresso_walnut: {
            wood: '#7E502C',
            front: '#3A4E48',
            counter: '#F1E6D4',
            brass: '#D4A24C',
            iron: '#2E343E',
            ceramic: '#FFF6E5',
            pastry: '#D59245',
            icing: '#FF8A80',
            glow: '#FF9E2C'
        },
        nordic_oat: {
            wood: '#CFA97A',
            front: '#E5DCCB',
            counter: '#F8F5EE',
            brass: '#C9A25B',
            iron: '#48505C',
            ceramic: '#FFFFFF',
            pastry: '#D6974A',
            icing: '#56A846',
            glow: '#FFE49E'
        },
        mint_patisserie: {
            wood: '#B98758',
            front: '#6CB8A6',
            counter: '#FFF8F0',
            brass: '#DFB15B',
            iron: '#3E4652',
            ceramic: '#FFF4F6',
            pastry: '#D89648',
            icing: '#FF8A80',
            glow: '#FFD27D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barW = widthSpan * S;
    const barD = 0.78 * S;
    const counterH = 0.84 * S;
    const topThick = 0.055 * S;
    const plinthH = 0.095 * S;
    const bodyW = barW - 0.05 * S;
    const bodyD = barD - 0.06 * S;
    const bodyH = counterH - topThick - plinthH + 0.012 * S;
    const bodyCenterY = plinthH + bodyH * 0.5 - 0.006 * S;
    const caseW = Math.min(0.68 * S, barW * 0.36);
    const caseH = 0.34 * S;
    const caseD = 0.44 * S;
    const caseX = barW * 0.5 - caseW * 0.5 - 0.10 * S;
    const caseZ = 0.04 * S;

    const L = strictLayout({
        S,
        barW,
        barD,
        counterH,
        topThick,
        plinthH,
        bodyW,
        bodyD,
        bodyH,
        bodyCenterY,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.60, 2.40),
        caseW,
        caseH,
        caseD,
        caseX,
        caseZ,
        caseTopY: counterH + caseH + 0.032 * S,
        esprX: -barW * 0.5 + 0.30 * S,
        esprZ: -0.06 * S,
        posX: -barW * 0.05,
        posZ: 0.05 * S,
        rRail: 0.017 * S,
        rPost: 0.022 * S,
        rCup: 0.032 * S,
        rGauge: 0.030 * S,
        rCanister: 0.046 * S,
        rBulb: 0.036 * S,
        drawerW: barW * 0.38,
        drawerH: 0.13 * S,
        drawerD: bodyD * 0.62,
        drawerStroke: 0.28 * S,
        alcoveW: barW * 0.44,
        alcoveH: bodyH - 0.12 * S,
        doorW: (barW * 0.44 - 0.03 * S) * 0.5,
        doorH: bodyH - 0.14 * S,
        canopyH: 0.92 * S
    });

    const matWood = makeMat('mat_bar_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matFront = makeMat('mat_bar_front', 'primary_surface', {
        color: pal.front,
        roughness: 0.56,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matCounter = makeMat('mat_bar_counter', 'stone_mineral', {
        color: pal.counter,
        roughness: 0.46,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone'
    });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_bar_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.36,
        metalness: 0.50,
        hdrMetalness: 0.84
    });
    const matCeramic = makeMat('mat_bar_ceramic', 'secondary_trim', {
        color: pal.ceramic,
        roughness: 0.18,
        metalness: 0.04
    });
    const matPastry = makeMat('mat_bar_pastry', 'organic_skin', {
        color: pal.pastry,
        roughness: 0.78,
        metalness: 0.02
    });
    const matIcing = makeMat('mat_bar_icing', 'cloth_accent', {
        color: pal.icing,
        roughness: 0.46,
        metalness: 0.02
    });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
        color: '#D8F2FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.28,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGlow = makeMat('mat_bar_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_cafe_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROAST & CRUMB', w * 0.5, h * 0.38, w - 60);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ESPRESSO  ·  LATTE  ·  PASTRY', w * 0.5, h * 0.68, w - 60);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

    const matMenuDecal = makeCanvasDecal('mat_cafe_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1F242A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6CFA3';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFD27D';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DAILY MENU', w * 0.5, 56, w - 48);
        ctx.fillStyle = '#F5F0E6';
        ctx.font = '26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Espresso ............ $3.50', 40, 114, w * 0.44);
        ctx.fillText('Oat Latte ........... $4.80', 40, 158, w * 0.44);
        ctx.fillText('Cold Brew ........... $4.50', 40, 202, w * 0.44);
        ctx.fillText('Croissant ........... $3.80', w * 0.52, 114, w * 0.42);
        ctx.fillText('Berry Tart .......... $4.90', w * 0.52, 158, w * 0.42);
        ctx.fillText('Matcha Cup .......... $5.20', w * 0.52, 202, w * 0.42);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0 });

    const matPosDecal = makeCanvasDecal('mat_pos_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#243447';
        ctx.fillRect(14, 14, w - 28, 44);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ORDER #108', 24, 44, w - 48);
        ctx.fillStyle = '#3A4E48';
        ctx.fillRect(14, 72, 108, 66);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(134, 72, 108, 66);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(14, 150, 108, 66);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(134, 150, 108, 66);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LATTE', 68, 112, 96);
        ctx.fillText('PASTRY', 188, 112, 96);
        ctx.fillText('TEA', 68, 190, 96);
        ctx.fillText('PAY $8.60', 188, 190, 96);
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.16,
        metalness: 0.05,
        emissive: '#7CE8FF',
        emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: '#7CE8FF',
        dayEmissiveIntensity: 0.30,
        nightEmissive: '#7CE8FF',
        nightEmissiveIntensity: 0.95
    });

    const matGaugeDecal = makeCanvasDecal('mat_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EC';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#1F242A';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 8, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
        if (matByName.mat_bar_front) matByName.mat_bar_front.color.set(p.front);
        if (matByName.mat_bar_counter) matByName.mat_bar_counter.color.set(p.counter);
        if (matByName.mat_bar_brass) matByName.mat_bar_brass.color.set(p.brass);
        if (matByName.mat_bar_iron) matByName.mat_bar_iron.color.set(p.iron);
        if (matByName.mat_bar_ceramic) matByName.mat_bar_ceramic.color.set(p.ceramic);
        if (matByName.mat_bar_icing) matByName.mat_bar_icing.color.set(p.icing);
        if (matByName.mat_bar_glow) {
            matByName.mat_bar_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_glow, g, 0.22);
            setNightEmissive(matByName.mat_bar_glow, g, 1.45);
        }
    });

    // 1. Primary Structure: Grounded Toe-Kick Plinth, Core Cabinet Carcass & Thick Countertop
    const plinth = markNamedPart(makeMesh(
        'bar_base_plinth',
        makeRoundedBox(L.bodyW - 0.04 * S, L.plinthH, L.bodyD - 0.05 * S, 0.012 * S, 2, L.smooth),
        matIron
    ));
    plinth.position.set(0, L.plinthH * 0.5, -0.01 * S);
    animGroup.add(plinth);

    const coreBody = markNamedPart(makeMesh(
        'bar_cabinet_core',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD * 0.56, 0.014 * S, 2, L.smooth),
        matWood
    ));
    coreBody.position.set(0, L.bodyCenterY, L.bodyD * 0.16);
    animGroup.add(coreBody);

    const countertop = markNamedPart(makeMesh(
        'bar_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.topThick, L.barD, 0.018 * S, 2, L.smooth)),
        matCounter
    ));
    countertop.position.set(0, L.counterH - L.topThick * 0.5, 0);
    animGroup.add(countertop);

    const counterEdgeTrim = makeMesh(
        'bar_counter_brass_trim',
        makeRoundedBox(L.barW + 0.008 * S, 0.012 * S, L.barD + 0.008 * S, 0.005 * S, 1, 2.5),
        matBrass
    );
    counterEdgeTrim.position.set(0, L.counterH - L.topThick + 0.006 * S, 0);
    animGroup.add(counterEdgeTrim);

    // Side end-panels bridging front to rear seamlessly
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `bar_side_panel_${tag}`,
            makeRecessedPanel(0.055 * S, L.bodyH, L.bodyD - 0.016 * S, 0.042 * S, 0.022 * S, 0.008 * S, {
                face: sgn > 0 ? '+x' : '-x'
            }),
            matFront
        );
        sidePanel.position.set(sgn * (L.bodyW * 0.5 - 0.024 * S), L.bodyCenterY, 0);
        animGroup.add(sidePanel);
    }

    // 2. Front (+Z) Customer Facade: 3 Wainscoting Bays, Pilasters, Brass Footrail & Signboard Plaque
    const bayCount = 3;
    const pilasterW = 0.068 * S;
    const bayW = (L.bodyW - pilasterW * (bayCount + 1)) / bayCount;
    const frontZ = L.bodyD * 0.5 - 0.018 * S;
    let centerBayMesh = null;

    for (let i = 0; i < bayCount; i++) {
        const bx = -L.bodyW * 0.5 + pilasterW + bayW * 0.5 + i * (bayW + pilasterW);
        const bay = makeMesh(
            `bar_front_bay_${i + 1}`,
            makeRecessedPanel(bayW, L.bodyH - 0.04 * S, 0.044 * S, 0.045 * S, 0.020 * S, 0.007 * S, { face: '+z' }),
            matFront
        );
        bay.position.set(bx, L.bodyCenterY, frontZ);
        animGroup.add(bay);
        if (i === 1) centerBayMesh = bay;
    }

    for (let i = 0; i <= bayCount; i++) {
        const px = -L.bodyW * 0.5 + pilasterW * 0.5 + i * (bayW + pilasterW);
        const pilaster = makeMesh(
            `bar_front_pilaster_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, L.bodyH + 0.006 * S, 0.058 * S, 0.010 * S, 2, L.smooth)),
            matWood
        );
        pilaster.position.set(px, L.bodyCenterY, frontZ + 0.004 * S);
        animGroup.add(pilaster);
    }

    // Front plaque mounted strictly proud of center wainscoting via mountOnBounds + mountSurfaceDecal
    const plaqueW = Math.min(0.46 * S, bayW * 0.92);
    const plaqueH = 0.22 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'bar_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.002 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('bar_front_plaque_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // Customer Brass Footrail (+Z base)
    const railY = 0.14 * S;
    const railZ = L.barD * 0.5 + 0.055 * S;
    const railHalfW = L.bodyW * 0.44;
    const footrail = markNamedPart(makeStrutBetween(
        'bar_brass_footrail',
        [-railHalfW, railY, railZ],
        [railHalfW, railY, railZ],
        L.rRail,
        matBrass,
        { parent: animGroup, embed: 0.01 * S, radialSeg: 10 }
    ));
    const endCapGeo = new THREE.SphereGeometry(L.rRail * 1.18, 8, 6);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`bar_footrail_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
        cap.position.set(sgn * (railHalfW + 0.008 * S), railY, railZ);
        animGroup.add(cap);
    }
    endCapGeo.dispose();
    for (const bx of [-railHalfW * 0.82, 0, railHalfW * 0.82]) {
        const tag = bx < 0 ? 'r' : (bx > 0 ? 'l' : 'c');
        makeStrutBetween(
            `bar_footrail_bracket_${tag}`,
            [bx, railY, L.bodyD * 0.5 - 0.04 * S],
            [bx, railY, railZ],
            L.rRail * 0.72,
            matBrass,
            { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `bar_footrail_post_${tag}`,
            [bx, 0.0, railZ],
            [bx, railY, railZ],
            L.rRail * 0.72,
            matBrass,
            { parent: animGroup, embedA: 0.0, embedB: 0.012 * S, radialSeg: 8 }
        );
    }

    // 3. Rear (-Z) Barista Side: Recessed Service Alcove, Outward-Swinging Doors, Sliding Cash Drawer & Open Cubby
    const rearFaceZ = -L.bodyD * 0.5 + 0.018 * S;
    const alcoveX = L.bodyW * 0.5 - L.alcoveW * 0.5 - 0.07 * S;
    const alcoveMesh = markNamedPart(makeMesh(
        'bar_rear_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, 0.28 * S, 0.028 * S, 0.24 * S, 0.006 * S, { face: '-z' }),
        matWood
    ));
    alcoveMesh.position.set(alcoveX, L.bodyCenterY, rearFaceZ + 0.13 * S);
    animGroup.add(alcoveMesh);

    const interiorShelf = makeMesh(
        'bar_rear_interior_shelf',
        makeRoundedBox(L.alcoveW - 0.07 * S, 0.022 * S, 0.20 * S, 0.005 * S, 1, 2.5),
        matWood
    );
    interiorShelf.position.set(alcoveX, L.bodyCenterY - 0.02 * S, rearFaceZ + 0.13 * S);
    animGroup.add(interiorShelf);

    // Coffee bean canisters stored inside rear alcove
    const canisterGeo = makeLatheProfile([
        [0, 0], [L.rCanister, 0], [L.rCanister, 0.13 * S], [L.rCanister * 0.88, 0.145 * S],
        [L.rCanister * 0.88, 0.165 * S], [0, 0.165 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const can = makeMesh(`bar_bean_canister_${i + 1}`, canisterGeo, i === 0 ? matBrass : matIron);
        can.position.set(alcoveX + (i === 0 ? -0.10 * S : 0.09 * S), L.bodyCenterY - 0.009 * S, rearFaceZ + 0.12 * S);
        animGroup.add(can);
    }
    canisterGeo.dispose();

    // Twin Outward-Swinging Rear Doors (hinged at outer edges on -Z; -Y on +X hinge and +Y on -X hinge swing cleanly OUTWARD toward -Z)
    const maxDoorRad = 1.45;
    const doorLeftHingeX = alcoveX + L.alcoveW * 0.5 - 0.018 * S;
    const doorRightHingeX = alcoveX - L.alcoveW * 0.5 + 0.018 * S;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorLeftHingeX, L.bodyCenterY, rearFaceZ - 0.012 * S], {
        role: 'cabinet_door_left',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * maxDoorRad, 0] });
    const doorLPanel = markNamedPart(makeMesh(
        'bar_rear_door_l',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.024 * S, 0.007 * S, 2, 2.5)),
        matFront
    ));
    doorLPanel.position.set(-L.doorW * 0.5, 0, 0);
    const doorLPull = makeMesh('bar_door_l_pull', makeRoundedBox(0.020 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.6), matBrass);
    doorLPull.position.set(-L.doorW + 0.036 * S, 0.06 * S, -0.020 * S);
    doorLOff.add(doorLPanel, doorLPull);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorRightHingeX, L.bodyCenterY, rearFaceZ - 0.012 * S], {
        role: 'cabinet_door_right',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [0, 105] },
        defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * maxDoorRad, 0] });
    const doorRPanel = markNamedPart(makeMesh(
        'bar_rear_door_r',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.024 * S, 0.007 * S, 2, 2.5)),
        matFront
    ));
    doorRPanel.position.set(L.doorW * 0.5, 0, 0);
    const doorRPull = makeMesh('bar_door_r_pull', makeRoundedBox(0.020 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.6), matBrass);
    doorRPull.position.set(L.doorW - 0.036 * S, 0.06 * S, -0.020 * S);
    doorROff.add(doorRPanel, doorRPull);

    // Rear Right (-X) Upper Sliding Cash/Utensil Drawer + Lower Open Storage Cubby
    const rightColX = -L.bodyW * 0.5 + L.drawerW * 0.5 + 0.07 * S;
    const drawerY = L.counterH - L.topThick - L.drawerH * 0.5 - 0.035 * S;
    const drawerCavity = makeMesh(
        'bar_rear_drawer_housing',
        makeRecessedPanel(L.drawerW + 0.036 * S, L.drawerH + 0.036 * S, L.drawerD + 0.04 * S, 0.018 * S, L.drawerD, 0.005 * S, { face: '-z' }),
        matWood
    );
    drawerCavity.position.set(rightColX, drawerY, rearFaceZ + L.drawerD * 0.5 + 0.01 * S);
    animGroup.add(drawerCavity);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [rightColX, drawerY, rearFaceZ - 0.010 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'bar_cash_drawer_box',
        makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.010 * S, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'bar_cash_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
        matFront
    );
    drawerFront.position.set(0, 0, -0.006 * S);
    const drawerPull = makeMesh('bar_cash_drawer_pull', makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6), matBrass);
    drawerPull.position.set(0, 0, -0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    const cubbyH = L.bodyH - L.drawerH - 0.14 * S;
    const cubbyY = L.plinthH + cubbyH * 0.5 + 0.03 * S;
    const openCubby = markNamedPart(makeMesh(
        'bar_rear_open_cubby',
        makeRecessedPanel(L.drawerW + 0.036 * S, cubbyH, 0.26 * S, 0.024 * S, 0.22 * S, 0.006 * S, { face: '-z' }),
        matWood
    ));
    openCubby.position.set(rightColX, cubbyY, rearFaceZ + 0.12 * S);
    animGroup.add(openCubby);

    // Stacked ceramic mugs inside the open cubby
    const cupGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.82, 0], [L.rCup, 0.068 * S], [L.rCup * 0.86, 0.068 * S], [0, 0.056 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const cup = makeMesh(`bar_cubby_cup_${i + 1}`, cupGeo, matCeramic);
        cup.position.set(rightColX + (i - 1) * 0.095 * S, cubbyY - cubbyH * 0.5 + 0.024 * S, rearFaceZ + 0.09 * S);
        animGroup.add(cup);
    }

    // 4. Countertop Hero Left (+X): Glass Pastry Display Vitrine with Sculpted Pastries & Warm LED Strip
    const caseGroup = makeGroup('bar_pastry_case_group');
    caseGroup.position.set(L.caseX, L.counterH, L.caseZ);
    animGroup.add(caseGroup);

    const caseBase = markNamedPart(makeMesh(
        'pastry_case_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW, 0.036 * S, L.caseD, 0.010 * S, 2, 2.5)),
        matBrass
    ));
    caseBase.position.set(0, 0.016 * S, 0);
    caseGroup.add(caseBase);

    const caseGlass = markNamedPart(makeMesh(
        'pastry_case_glass',
        makeRoundedBox(L.caseW - 0.024 * S, L.caseH, L.caseD - 0.024 * S, 0.026 * S, 2, 2.4),
        matGlass,
        false
    ));
    caseGlass.position.set(0, 0.032 * S + L.caseH * 0.5, 0);
    caseGroup.add(caseGlass);

    const caseTopCap = makeMesh(
        'pastry_case_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.04 * S, 0.018 * S, L.caseD - 0.04 * S, 0.008 * S, 2, 2.5)),
        matBrass
    );
    caseTopCap.position.set(0, 0.032 * S + L.caseH, 0);
    caseGroup.add(caseTopCap);

    const caseLedStrip = makeMesh(
        'pastry_case_led_strip',
        makeRoundedBox(L.caseW - 0.10 * S, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    caseLedStrip.position.set(0, 0.032 * S + L.caseH - 0.014 * S, 0);
    caseGroup.add(caseLedStrip);

    // 2 Interior stepped display trays + pastries
    const trayBot = makeMesh('pastry_tray_lower', makeRoundedBox(L.caseW - 0.08 * S, 0.014 * S, L.caseD - 0.09 * S, 0.005 * S, 1, 2.5), matCeramic);
    trayBot.position.set(0, 0.042 * S, 0);
    const trayTop = makeMesh('pastry_tray_upper', makeRoundedBox(L.caseW - 0.10 * S, 0.014 * S, L.caseD * 0.56, 0.005 * S, 1, 2.5), matCeramic);
    trayTop.position.set(0, 0.185 * S, -0.02 * S);
    caseGroup.add(trayBot, trayTop);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `pastry_tray_post_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.caseW * 0.34), 0.036 * S, -0.02 * S],
            [sgn * (L.caseW * 0.34), 0.185 * S, -0.02 * S],
            0.008 * S,
            matBrass,
            { parent: caseGroup, embed: 0.008 * S, radialSeg: 8 }
        );
    }

    // Croissants on lower tray
    const croissantGeo = makeTaperedTube(
        [[-0.048 * S, 0, 0.018 * S], [-0.022 * S, 0.014 * S, -0.010 * S], [0, 0.018 * S, -0.016 * S], [0.022 * S, 0.014 * S, -0.010 * S], [0.048 * S, 0, 0.018 * S]],
        [0.010 * S, 0.022 * S, 0.028 * S, 0.022 * S, 0.010 * S],
        10,
        8
    );
    for (let i = 0; i < 2; i++) {
        const crois = makeMesh(`pastry_croissant_${i + 1}`, croissantGeo, matPastry);
        crois.position.set((i === 0 ? -0.11 * S : 0.11 * S), 0.062 * S, 0.03 * S);
        crois.rotation.y = (i === 0 ? 0.18 : -0.22) + (rand() - 0.5) * 0.08;
        caseGroup.add(crois);
    }
    croissantGeo.dispose();

    // Frosted cupcakes on upper tray
    const cakeBaseGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.032 * S, 0.034 * S], [0, 0.034 * S]], 10);
    const cakeTopGeo = makeLatheProfile([[0, 0], [0.034 * S, 0.004 * S], [0.024 * S, 0.024 * S], [0.008 * S, 0.036 * S], [0, 0.040 * S]], 10);
    for (let i = 0; i < 2; i++) {
        const cx = (i === 0 ? -0.10 * S : 0.10 * S);
        const cBase = makeMesh(`pastry_cupcake_base_${i + 1}`, cakeBaseGeo, matPastry);
        cBase.position.set(cx, 0.192 * S, -0.02 * S);
        const cTop = makeMesh(`pastry_cupcake_icing_${i + 1}`, cakeTopGeo, matIcing);
        cTop.position.set(cx, 0.224 * S, -0.02 * S);
        caseGroup.add(cBase, cTop);
    }
    cakeBaseGeo.dispose();
    cakeTopGeo.dispose();

    // 5. Countertop Hero Right (-X): Artisan Espresso Machine & POS Terminal
    const esprGroup = makeGroup('bar_espresso_group');
    esprGroup.position.set(L.esprX, L.counterH, L.esprZ);
    animGroup.add(esprGroup);

    const esprBody = markNamedPart(makeMesh(
        'espresso_machine_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.34 * S, 0.024 * S, 2, 2.35)),
        matIron
    ));
    esprBody.position.set(0, 0.145 * S, -0.03 * S);
    esprGroup.add(esprBody);

    const esprCrown = makeMesh(
        'espresso_cup_warmer',
        makeRoundedBox(0.38 * S, 0.024 * S, 0.28 * S, 0.008 * S, 2, 2.5),
        matBrass
    );
    esprCrown.position.set(0, 0.300 * S, -0.03 * S);
    esprGroup.add(esprCrown);

    const esprDrip = makeMesh(
        'espresso_drip_tray',
        makeRecessedPanel(0.38 * S, 0.036 * S, 0.15 * S, 0.016 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }),
        matBrass
    );
    esprDrip.position.set(0, 0.018 * S, 0.14 * S);
    esprGroup.add(esprDrip);

    // Twin group heads + portafilters
    const groupGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.034 * S, 0.048 * S], [0, 0.048 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * 0.10 * S;
        const head = makeMesh(`espresso_group_head_${tag}`, groupGeo, matBrass);
        head.position.set(gx, 0.145 * S, 0.135 * S);
        esprGroup.add(head);
        makeStrutBetween(
            `espresso_portafilter_${tag}`,
            [gx, 0.155 * S, 0.15 * S],
            [gx, 0.145 * S, 0.25 * S],
            [0.009 * S, 0.013 * S],
            matWood,
            { parent: esprGroup, embed: 0.010 * S, radialSeg: 8 }
        );
    }
    groupGeo.dispose();

    // Circular espresso pressure gauge (+Z front face)
    const gaugeGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.020 * S], [0, 0.020 * S]], 12);
    const gaugeBezel = makeMesh('espresso_pressure_gauge', gaugeGeo, matBrass);
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(0, 0.235 * S, 0.132 * S);
    esprGroup.add(gaugeBezel);
    mountSurfaceDecal('espresso_gauge_decal', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: esprGroup
    });
    gaugeGeo.dispose();

    // Two ceramic cups warming on top of espresso machine
    for (let i = 0; i < 2; i++) {
        const topCup = makeMesh(`espresso_top_cup_${i + 1}`, cupGeo, matCeramic);
        topCup.position.set((i === 0 ? -0.08 * S : 0.06 * S), 0.312 * S, -0.02 * S);
        topCup.rotation.y = (i === 0 ? 0.3 : -0.4);
        esprGroup.add(topCup);
    }
    cupGeo.dispose();

    // Center-Right POS Tablet Terminal
    const posBase = makeMesh('pos_stand_base', makeRoundedBox(0.14 * S, 0.020 * S, 0.12 * S, 0.007 * S, 2, 2.5), matIron);
    posBase.position.set(L.posX, L.counterH + 0.008 * S, L.posZ);
    animGroup.add(posBase);
    makeStrutBetween(
        'pos_stand_neck',
        [L.posX, L.counterH + 0.014 * S, L.posZ],
        [L.posX, L.counterH + 0.15 * S, L.posZ - 0.02 * S],
        0.014 * S,
        matIron,
        { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
    );
    const posScreen = markNamedPart(makeMesh(
        'pos_tablet_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.17 * S, 0.022 * S, 0.010 * S, 2, 2.5)),
        matIron
    ));
    posScreen.position.set(L.posX, L.counterH + 0.18 * S, L.posZ - 0.015 * S);
    posScreen.rotation.x = -0.34;
    animGroup.add(posScreen);
    mountSurfaceDecal('pos_screen_decal', posScreen, matPosDecal, [0.21 * S, 0.14 * S], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    // 6. Optional Structure Knob: Overhead Menu Gantry, Chalkboard Header & Warm Pendant Globes
    let canopyHeader = null;
    if (hasOverheadMenu) {
        const postX = L.barW * 0.5 - 0.085 * S;
        const postZ = -L.barD * 0.5 + 0.095 * S;
        const canopyTopY = L.counterH + L.canopyH;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `canopy_post_${tag}`,
                [sgn * postX, L.counterH - 0.02 * S, postZ],
                [sgn * postX, canopyTopY, postZ],
                L.rPost,
                matIron,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 10 }
            );
            const flange = makeMesh(`canopy_post_flange_${tag}`, makeRoundedBox(0.08 * S, 0.022 * S, 0.08 * S, 0.008 * S, 2, 2.5), matBrass);
            flange.position.set(sgn * postX, L.counterH + 0.008 * S, postZ);
            animGroup.add(flange);
            makeStrutBetween(
                `canopy_arm_${tag}`,
                [sgn * postX, canopyTopY - 0.02 * S, postZ],
                [sgn * postX, canopyTopY - 0.02 * S, 0.18 * S],
                L.rPost * 0.85,
                matIron,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
            );
        }

        canopyHeader = markNamedPart(makeMesh(
            'canopy_menu_header',
            bakeConvexEdgeHighlight(makeRoundedBox(L.barW - 0.06 * S, 0.34 * S, 0.065 * S, 0.014 * S, 2, 2.5)),
            matWood
        ));
        canopyHeader.position.set(0, canopyTopY + 0.04 * S, postZ + 0.02 * S);
        animGroup.add(canopyHeader);

        mountSurfaceDecal('canopy_menu_decal', canopyHeader, matMenuDecal, [(L.barW - 0.22 * S), 0.26 * S], {
            face: '+z',
            surfaceOffset: 0.0045
        });

        const pendantBar = makeStrutBetween(
            'canopy_pendant_rail',
            [-postX, canopyTopY - 0.02 * S, 0.14 * S],
            [postX, canopyTopY - 0.02 * S, 0.14 * S],
            0.014 * S,
            matBrass,
            { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        );

        const shadeGeo = makeLatheProfile([
            [0, 0.085 * S], [0.026 * S, 0.085 * S], [0.086 * S, 0], [0.076 * S, 0], [0.020 * S, 0.075 * S], [0, 0.075 * S]
        ], 12);
        const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
        const lampOffsets = [-L.barW * 0.28, 0, L.barW * 0.28];
        for (const [idx, lx] of lampOffsets.entries()) {
            makeStrutBetween(
                `pendant_cord_${idx + 1}`,
                [lx, canopyTopY - 0.02 * S, 0.14 * S],
                [lx, canopyTopY - 0.20 * S, 0.14 * S],
                0.006 * S,
                matIron,
                { parent: animGroup, embed: 0.010 * S, radialSeg: 6 }
            );
            const shade = makeMesh(`pendant_shade_${idx + 1}`, shadeGeo, matBrass);
            shade.position.set(lx, canopyTopY - 0.275 * S, 0.14 * S);
            const bulb = makeMesh(`pendant_bulb_${idx + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, canopyTopY - 0.265 * S, 0.14 * S);
            animGroup.add(shade, bulb);
        }
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cup_slot', animGroup, [-L.barW * 0.14, L.counterH, L.barD * 0.18], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [L.caseX, L.caseTopY, L.caseZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([plinth, coreBody, countertop, footrail], {
        name: 'col_bar_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });
    addAutoCollider(caseGroup, {
        name: 'col_pastry_case',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });
    if (canopyHeader) {
        addAutoCollider(canopyHeader, {
            name: 'col_canopy_menu',
            type: 'box',
            parentNode: animGroup,
            layer: 'prop'
        });
    }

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