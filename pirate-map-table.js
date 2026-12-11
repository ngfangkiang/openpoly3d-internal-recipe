// Asset: pirate_map_table | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pirate_map_table',
    name: 'Pirate Captain Map Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['pirate', 'map_table', 'nautical', 'captain_cabin', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galleon_oak', options: ['galleon_oak', 'ghost_ship_ebony', 'royal_admiral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.05 },
        hasShipLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Galleon Map Table', values: { colorway: 'galleon_oak', accentColor: '', widthSpan: 1.50, hasShipLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cabin Desk', values: { colorway: 'galleon_oak', accentColor: '', widthSpan: 1.25, hasShipLantern: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Admiral War Table', values: { colorway: 'royal_admiral', accentColor: '', widthSpan: 1.75, hasShipLantern: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Ghost Ship Midnight', values: { colorway: 'ghost_ship_ebony', accentColor: '#00E5FF', widthSpan: 1.45, hasShipLantern: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Chart Bench', values: { colorway: 'royal_admiral', accentColor: '#FF9E2C', widthSpan: 1.60, hasShipLantern: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pirate_captain_chair', 'nautical_ship_wheel_stand', 'captain_rum_barrel_bar', 'brass_orrery_globe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeDiamondBlade, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galleon_oak', 'ghost_ship_ebony', 'royal_admiral'], 'galleon_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.75, 1.50);
    const hasShipLantern = options.hasShipLantern !== undefined ? Boolean(options.hasShipLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasShipLantern, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galleon_oak: { wood: '#8B5A32', darkWood: '#5E3A1E', brass: '#D4A24C', iron: '#3A414A', leather: '#5A3420', wax: '#B8323C', glow: '#FF9E2C' },
        ghost_ship_ebony: { wood: '#434C54', darkWood: '#293038', brass: '#A69E76', iron: '#2A313A', leather: '#333C42', wax: '#7A3B8C', glow: '#00E5FF' },
        royal_admiral: { wood: '#7D3E2D', darkWood: '#4E241A', brass: '#E0B455', iron: '#343D4B', leather: '#28456E', wax: '#C93B4B', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.galleon_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.78 * S,
        deskD: 0.86 * S,
        topThick: 0.068 * S,
        apronH: 0.145 * S,
        legH: 0.725 * S,
        legInsetX: 0.115 * S,
        legInsetZ: 0.115 * S,
        stretcherY: 0.175 * S,
        drawerW: Math.min(0.62 * S, widthSpan * S * 0.46),
        drawerH: 0.112 * S,
        drawerD: 0.62 * S,
        drawerStroke: 0.34 * S,
        mapW: Math.min(0.84 * S, widthSpan * S * 0.56),
        mapD: 0.58 * S,
        rCompass: 0.056 * S,
        rLantern: 0.068 * S,
        rScroll: 0.022 * S,
        rCoin: 0.018 * S,
        hasShipLantern
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const matWood = makeMat('mat_oak_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_dark_timber', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.85
    });
    const matSteel = makeMat('mat_steel_blade', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'leather'
    });
    const matParchment = makeMat('mat_parchment', 'primary_surface', {
        color: '#EFE0BC', roughness: 0.86, metalness: 0.01
    });
    const matWax = makeMat('mat_wax_seal', 'cloth_accent', {
        color: pal.wax, roughness: 0.34, metalness: 0.06
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMapDecal = makeCanvasDecal('decal_pirate_chart', (ctx, w, h) => {
        ctx.fillStyle = '#EAD7AE';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#7A542E';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        ctx.strokeStyle = 'rgba(122, 84, 46, 0.28)';
        ctx.lineWidth = 2;
        for (let i = 1; i < 6; i++) {
            const x = (w / 6) * i;
            const y = (h / 6) * i;
            ctx.beginPath(); ctx.moveTo(x, 32); ctx.lineTo(x, h - 32); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(32, y); ctx.lineTo(w - 32, y); ctx.stroke();
        }

        ctx.fillStyle = '#C9AD79';
        ctx.strokeStyle = '#6A4726';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(115, 165);
        ctx.quadraticCurveTo(175, 95, 255, 140);
        ctx.quadraticCurveTo(305, 195, 230, 265);
        ctx.quadraticCurveTo(145, 295, 110, 235);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(315, 285);
        ctx.quadraticCurveTo(385, 245, 430, 310);
        ctx.quadraticCurveTo(445, 395, 365, 415);
        ctx.quadraticCurveTo(295, 385, 315, 285);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.setLineDash([12, 10]);
        ctx.strokeStyle = '#A82626';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(95, 395);
        ctx.bezierCurveTo(185, 365, 235, 315, 275, 245);
        ctx.bezierCurveTo(310, 200, 345, 280, 372, 345);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#C42222';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(354, 327); ctx.lineTo(392, 365);
        ctx.moveTo(392, 327); ctx.lineTo(354, 365);
        ctx.stroke();

        const cx = 118, cy = 112, rRose = 42;
        ctx.strokeStyle = '#5C3B1E';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, rRose, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 8; k++) {
            const ang = (k * Math.PI) / 4;
            const len = k % 2 === 0 ? rRose : rRose * 0.62;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
            ctx.stroke();
        }

        ctx.fillStyle = '#4B2E14';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('SKULL COVE', 260, 86, 220);
        ctx.font = 'italic 18px serif';
        ctx.fillText('DEAD MANS REEF', 368, 450, 200);
    }, { width: 512, height: 512, roughness: 0.86, metalness: 0.01 });

    const matCompassDecal = makeCanvasDecal('decal_nautical_compass', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F3E5C2';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#7C5824';
        ctx.lineWidth = 6;
        ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const a = (i * Math.PI) / 8;
            const inner = i % 4 === 0 ? r * 0.68 : r * 0.82;
            ctx.strokeStyle = '#4E3418';
            ctx.lineWidth = i % 4 === 0 ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
            ctx.lineTo(cx + Math.cos(a) * (r * 0.94), cy + Math.sin(a) * (r * 0.94));
            ctx.stroke();
        }

        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.66);
        ctx.lineTo(cx + 12, cy);
        ctx.lineTo(cx - 12, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2A313A';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.66);
        ctx.lineTo(cx + 12, cy);
        ctx.lineTo(cx - 12, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#3B2310';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('N', cx, cy - r * 0.72 + 8, 40);
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galleon_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oak_wood) matByName.mat_oak_wood.color.set(p.wood);
        if (matByName.mat_dark_timber) matByName.mat_dark_timber.color.set(p.darkWood);
        if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_leather) matByName.mat_leather.color.set(p.leather);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Tabletop & Brass Corner Brackets
    const tabletop = markNamedPart(makeMesh(
        'table_plank_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, smooth)),
        matWood
    ));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const cornerPlateW = 0.11 * S;
    const cornerPlateH = L.topThick + 0.010 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(
                `table_corner_brass_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(cornerPlateW, cornerPlateH, cornerPlateW, 0.008 * S, 1, 2.5)),
                matBrass
            );
            brk.position.set(
                sx * (L.deskW * 0.5 - cornerPlateW * 0.5 + 0.008 * S),
                L.deskH - L.topThick * 0.5 + 0.001 * S,
                sz * (L.deskD * 0.5 - cornerPlateW * 0.5 + 0.008 * S)
            );
            animGroup.add(brk);

            const riv = makeMesh(`table_corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(
                sx * (L.deskW * 0.5 - 0.036 * S),
                L.deskH + 0.008 * S,
                sz * (L.deskD * 0.5 - 0.036 * S)
            );
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 2. Structural Aprons & Rear Detail (Back 3/4 Polish)
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronZBack = -L.deskD * 0.5 + L.legInsetZ;
    const apronZFront = L.deskD * 0.5 - L.legInsetZ;
    const apronXSpan = L.deskW - L.legInsetX * 2;
    const apronZSpan = L.deskD - L.legInsetZ * 2;

    const rearApron = markNamedPart(makeMesh(
        'table_apron_rear',
        makeRecessedPanel(apronXSpan, L.apronH, 0.044 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
        matDarkWood
    ));
    rearApron.position.set(0, apronY, apronZBack);
    animGroup.add(rearApron);

    const rearCradle = makeMesh(
        'table_rear_scroll_cradle',
        makeRecessedPanel(L.deskW * 0.44, 0.064 * S, 0.11 * S, 0.014 * S, 0.048 * S, 0.005 * S, { upAxis: '+y' }),
        matDarkWood
    );
    rearCradle.position.set(0, apronY - 0.045 * S, apronZBack - 0.055 * S);
    animGroup.add(rearCradle);

    const scrollGeo = makeLatheProfile([
        [0, 0], [L.rScroll, 0], [L.rScroll, 0.46 * S], [0, 0.46 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const sMesh = makeMesh(`rear_chart_scroll_${i + 1}`, scrollGeo, matParchment);
        sMesh.rotation.z = Math.PI * 0.5;
        sMesh.rotation.y = (i === 0 ? 0.04 : -0.05);
        sMesh.position.set(0.23 * S, apronY - 0.032 * S + i * 0.022 * S, apronZBack - 0.048 * S - i * 0.028 * S);
        animGroup.add(sMesh);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.042 * S, L.apronH, apronZSpan, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matDarkWood
        );
        sideApron.position.set(sgn * (L.deskW * 0.5 - L.legInsetX), apronY, 0);
        animGroup.add(sideApron);

        const frontFlankW = Math.max(0.10 * S, (apronXSpan - L.drawerW - 0.036 * S) * 0.5);
        const frontFlank = makeMesh(
            `table_apron_front_${tag}`,
            makeRoundedBox(frontFlankW, L.apronH, 0.040 * S, 0.008 * S, 1, 2.5),
            matDarkWood
        );
        frontFlank.position.set(sgn * (L.drawerW * 0.5 + 0.018 * S + frontFlankW * 0.5), apronY, apronZFront);
        animGroup.add(frontFlank);
    }

    // 3. Turned Galleon Baluster Legs, Ferrules, H-Stretcher & Iron Braces
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.040 * S, 0.05 * S],
        [0.028 * S, 0.14 * S],
        [0.044 * S, 0.24 * S],
        [0.048 * S, 0.36 * S],
        [0.030 * S, 0.48 * S],
        [0.046 * S, 0.60 * S],
        [0.046 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.043 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    const bandGeo = makeLatheProfile([
        [0, 0], [0.051 * S, 0], [0.051 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);

    const legX = L.deskW * 0.5 - L.legInsetX;
    const legZ = L.deskD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            const band = makeMesh(`table_leg_iron_band_${tag}`, bandGeo, matIron);
            band.position.set(sx * legX, 0.32 * S, sz * legZ);
            animGroup.add(leg, fer, band);
        }
        makeStrutBetween(
            `table_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.stretcherY, -legZ],
            [sx * legX, L.stretcherY, legZ],
            0.024 * S, matDarkWood, { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `table_iron_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.stretcherY, 0],
            [sx * (legX - 0.14 * S), apronY - 0.03 * S, 0],
            0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
        );
    }
    const centerBeam = markNamedPart(makeMesh(
        'table_center_stretcher',
        makeRoundedBox(legX * 2 + 0.02 * S, 0.048 * S, 0.068 * S, 0.012 * S, 1, 2.4),
        matDarkWood
    ));
    centerBeam.position.set(0, L.stretcherY, 0);
    animGroup.add(centerBeam);

    makeStrutBetween('table_rear_xbrace_a', [-legX, L.stretcherY + 0.02 * S, -legZ], [0, apronY - 0.02 * S, -legZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
    makeStrutBetween('table_rear_xbrace_b', [legX, L.stretcherY + 0.02 * S, -legZ], [0, apronY - 0.02 * S, -legZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });
    legGeo.dispose(); ferruleGeo.dispose(); bandGeo.dispose();

    // 4. Openable Front Chart Drawer (Prismatic Slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chart_pivot', animGroup, [0, apronY, apronZFront + 0.010 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_chart_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'drawer_chart_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, 2.4)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.009 * S);

    const drawerPlate = makeMesh(
        'drawer_brass_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.010 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    drawerPlate.position.set(0, 0, 0.024 * S);

    const drawerRing = makeMesh('drawer_brass_ring_pull', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16), matBrass);
    drawerRing.position.set(0, -0.010 * S, 0.033 * S);
    drawerRing.rotation.x = 0.25;
    drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerRing);

    // Drawer Interior Props (Scrolls & Gold Doubloons)
    const innerFloorY = -L.drawerH * 0.5 + 0.026 * S;
    for (let i = 0; i < 2; i++) {
        const dScroll = makeMesh(`drawer_inner_scroll_${i + 1}`, scrollGeo, matParchment);
        dScroll.rotation.z = Math.PI * 0.5;
        dScroll.rotation.y = (i === 0 ? 0.08 : -0.06);
        dScroll.position.set(0.22 * S - i * 0.02 * S, innerFloorY + L.rScroll, -0.14 * S - i * 0.075 * S);
        drawerOff.add(dScroll);
    }
    const coinGeo = new THREE.CylinderGeometry(L.rCoin, L.rCoin, 0.006 * S, 10);
    for (let c = 0; c < 3; c++) {
        const coin = makeMesh(`drawer_doubloon_${c + 1}`, coinGeo, matBrass);
        coin.position.set(-0.15 * S + c * 0.032 * S, innerFloorY + 0.003 * S + (c === 1 ? 0.006 * S : 0), -0.10 * S - (c % 2) * 0.025 * S);
        drawerOff.add(coin);
    }
    coinGeo.dispose();

    // 5. Unrolled Pirate Treasure Map & Surface Decal
    const mapGroup = K.makeGroup('pirate_map_group');
    mapGroup.position.set(-0.06 * S, L.deskH, 0.02 * S);
    mapGroup.rotation.y = 0.045;
    animGroup.add(mapGroup);

    const mapSheet = markNamedPart(makeMesh(
        'pirate_map_sheet',
        makeRoundedBox(L.mapW, 0.009 * S, L.mapD, 0.003 * S, 1, 2.4),
        matParchment
    ));
    mapSheet.position.set(0, 0.0045 * S, 0);
    mapGroup.add(mapSheet);

    const mapRollGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, L.mapD * 0.5], [0.020 * S, L.mapD], [0, L.mapD]
    ], 10);
    for (const sx of [-1, 1]) {
        const mRoll = makeMesh(`map_curled_edge_${sx > 0 ? 'l' : 'r'}`, mapRollGeo, matParchment);
        mRoll.rotation.x = Math.PI * 0.5;
        mRoll.position.set(sx * (L.mapW * 0.5 - 0.006 * S), 0.018 * S, -L.mapD * 0.5);
        mapGroup.add(mRoll);
    }
    mapRollGeo.dispose();

    mountSurfaceDecal('decal_treasure_map', mapSheet, matMapDecal, [L.mapW * 0.90, L.mapD * 0.88], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: mapGroup
    });

    // 6. Tabletop Pirate Props: Pinned Dagger, Brass Compass, Spyglass, Captain's Logbook
    const daggerGroup = K.makeGroup('pirate_dagger_group');
    daggerGroup.position.set(-L.mapW * 0.36, L.deskH + 0.005 * S, -L.mapD * 0.30);
    daggerGroup.rotation.set(0.14, 0.35, -0.20);
    animGroup.add(daggerGroup);

    const daggerBlade = markNamedPart(makeMesh('pirate_dagger_blade', makeDiamondBlade(0.16 * S, 0.018 * S, 0.026 * S, 0.007 * S, 0.35), matSteel));
    daggerBlade.rotation.x = Math.PI;
    daggerBlade.position.set(0, 0.13 * S, 0);
    const daggerGuard = makeMesh('pirate_dagger_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    daggerGuard.position.set(0, 0.135 * S, 0);
    const gripGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.015 * S, 0.045 * S], [0.012 * S, 0.095 * S], [0, 0.095 * S]], 10);
    const daggerGrip = makeMesh('pirate_dagger_grip', gripGeo, matLeather);
    daggerGrip.position.set(0, 0.140 * S, 0);
    const daggerPommel = makeMesh('pirate_dagger_pommel', new THREE.SphereGeometry(0.018 * S, 10, 8), matWax);
    daggerPommel.position.set(0, 0.244 * S, 0);
    daggerGroup.add(daggerBlade, daggerGuard, daggerGrip, daggerPommel);
    gripGeo.dispose();

    // Brass Nautical Compass with Circular Dial Decal
    const compassX = L.mapW * 0.32 - 0.06 * S;
    const compassZ = L.mapD * 0.24 + 0.02 * S;
    const compassGeo = makeLatheProfile([
        [0, 0], [L.rCompass, 0], [L.rCompass * 1.04, 0.014 * S], [L.rCompass * 0.96, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const compassMesh = markNamedPart(makeMesh('nautical_compass_body', compassGeo, matBrass));
    compassMesh.position.set(compassX, L.deskH + 0.007 * S, compassZ);
    animGroup.add(compassMesh);
    compassGeo.dispose();

    const compassDialDiam = L.rCompass * 1.66;
    mountSurfaceDecal('decal_compass_face', compassMesh, matCompassDecal, [compassDialDiam, compassDialDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Telescoping Brass Spyglass
    const spyGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.016 * S, 0.09 * S],
        [0.020 * S, 0.092 * S], [0.021 * S, 0.18 * S],
        [0.026 * S, 0.182 * S], [0.028 * S, 0.30 * S],
        [0.031 * S, 0.302 * S], [0.031 * S, 0.33 * S], [0, 0.33 * S]
    ], 12);
    const spyMesh = markNamedPart(makeMesh('brass_spyglass', spyGeo, matBrass));
    spyMesh.rotation.set(0, 0.48, Math.PI * 0.5);
    spyMesh.position.set(L.deskW * 0.36, L.deskH + 0.024 * S, 0.18 * S);
    const spyWrap = makeMesh('spyglass_leather_wrap', new THREE.CylinderGeometry(0.0275 * S, 0.0265 * S, 0.11 * S, 12), matLeather);
    spyWrap.rotation.set(0, 0.48, Math.PI * 0.5);
    spyWrap.position.set(L.deskW * 0.36 - Math.cos(0.48) * 0.23 * S, L.deskH + 0.024 * S, 0.18 * S + Math.sin(0.48) * 0.23 * S);
    animGroup.add(spyMesh, spyWrap);
    spyGeo.dispose();

    // Captain's Logbook (Front-Left Corner)
    const logGroup = K.makeGroup('captain_logbook_group');
    logGroup.position.set(-L.deskW * 0.36, L.deskH, 0.22 * S);
    logGroup.rotation.y = -0.22 + (rand() - 0.5) * 0.04;
    animGroup.add(logGroup);

    const logCover = makeMesh('logbook_cover', makeRoundedBox(0.18 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.4), matLeather);
    logCover.position.set(0, 0.018 * S, 0);
    const logPages = makeMesh('logbook_pages', makeRoundedBox(0.168 * S, 0.026 * S, 0.224 * S, 0.004 * S, 1, 2.5), matParchment);
    logPages.position.set(0.008 * S, 0.018 * S, 0);
    const logSeal = makeMesh('logbook_wax_seal', new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.008 * S, 10), matWax);
    logSeal.position.set(0.03 * S, 0.038 * S, 0.04 * S);
    logGroup.add(logCover, logPages, logSeal);

    // 7. Structure Knob: Brass Ship's Hurricane Lantern & Side Chart Rack
    if (L.hasShipLantern) {
        const lx = L.deskW * 0.36;
        const lz = -L.deskD * 0.27;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.12, 0.032 * S],
            [L.rLantern * 0.88, 0.068 * S], [L.rLantern * 0.95, 0.080 * S], [0, 0.080 * S]
        ], 14);
        const lanBase = markNamedPart(makeMesh('ship_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(lx, L.deskH, lz);
        animGroup.add(lanBase);

        const lanGlassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.86, 0.068 * S], [L.rLantern * 0.68, 0.145 * S], [0, 0.145 * S]
        ], 14);
        const lanGlass = makeMesh('ship_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lx, L.deskH + 0.076 * S, lz);
        animGroup.add(lanGlass);

        const flameGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0.012 * S], [0.022 * S, 0.032 * S], [0.010 * S, 0.058 * S], [0, 0.072 * S]
        ], 10);
        const lanFlame = markNamedPart(makeMesh('ship_lantern_flame', flameGeo, matGlow, false));
        lanFlame.position.set(lx, L.deskH + 0.095 * S, lz);
        animGroup.add(lanFlame);

        const lanCapGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.08, 0], [L.rLantern * 0.82, 0.038 * S],
            [L.rLantern * 0.45, 0.078 * S], [0.018 * S, 0.096 * S], [0, 0.096 * S]
        ], 14);
        const lanCap = makeMesh('ship_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(lx, L.deskH + 0.216 * S, lz);
        const lanRing = makeMesh('ship_lantern_ring', new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 8, 14), matBrass);
        lanRing.position.set(lx, L.deskH + 0.326 * S, lz);
        animGroup.add(lanCap, lanRing);

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
            const gx = lx + Math.cos(ang) * L.rLantern * 0.94;
            const gz = lz + Math.sin(ang) * L.rLantern * 0.94;
            makeStrutBetween(
                `ship_lantern_guard_${k + 1}`,
                [gx, L.deskH + 0.068 * S, gz],
                [gx, L.deskH + 0.224 * S, gz],
                0.005 * S, matBrass, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
            );
        }
        lanBaseGeo.dispose(); lanGlassGeo.dispose(); flameGeo.dispose(); lanCapGeo.dispose();

        // Asymmetric Side Chart-Tube Rack (+X Side)
        const rackX = L.deskW * 0.5 - L.legInsetX + 0.052 * S;
        const sideRack = makeMesh(
            'side_chart_rack',
            makeRecessedPanel(0.09 * S, 0.12 * S, 0.34 * S, 0.014 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }),
            matBrass
        );
        sideRack.position.set(rackX, apronY - 0.02 * S, 0);
        animGroup.add(sideRack);

        for (let s = 0; s < 2; s++) {
            const sideScroll = makeMesh(`side_rack_scroll_${s + 1}`, scrollGeo, matParchment);
            sideScroll.rotation.x = Math.PI * 0.5;
            sideScroll.rotation.z = (s === 0 ? 0.06 : -0.05);
            sideScroll.position.set(rackX + (s === 0 ? -0.014 * S : 0.018 * S), apronY + 0.008 * S, -0.23 * S);
            animGroup.add(sideScroll);
        }
    }
    scrollGeo.dispose();

    // 8. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, innerFloorY + 0.01 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.deskW * 0.34, L.deskH, -L.deskD * 0.24], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_pirate_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_pirate_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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