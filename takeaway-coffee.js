// Asset: takeaway_coffee | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Takeaway Coffee Cup with corrugated sleeve, cafe decals, coaster, and swap-ready sip/whipped lids.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'takeaway_coffee',
    name: 'Takeaway Coffee Cup',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop'],
    sceneTags: ['coffee', 'takeaway', 'cup', 'cafe', 'drink', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        roastTheme: { type: 'select', group: 'style', default: 'classic_kraft', options: ['classic_kraft', 'matcha_cream', 'mocha_gold', 'midnight_roast'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        lidStyle: { type: 'select', group: 'structure', default: 'dome_sip', options: ['dome_sip', 'whipped_dome'] },
        hasSleeveAndStirrer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cafe Latte', values: { roastTheme: 'classic_kraft', accentColor: '', cupHeight: 0.36, lidStyle: 'dome_sip', hasSleeveAndStirrer: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Espresso Cup', values: { roastTheme: 'mocha_gold', accentColor: '', cupHeight: 0.28, lidStyle: 'dome_sip', hasSleeveAndStirrer: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Venti Matcha Frappe', values: { roastTheme: 'matcha_cream', accentColor: '', cupHeight: 0.44, lidStyle: 'whipped_dome', hasSleeveAndStirrer: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Roast Glow', values: { roastTheme: 'midnight_roast', accentColor: '#FF9E2C', cupHeight: 0.38, lidStyle: 'dome_sip', hasSleeveAndStirrer: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Festive Whipped Mocha', values: { roastTheme: 'classic_kraft', accentColor: '#C93B4B', cupHeight: 0.34, lidStyle: 'whipped_dome', hasSleeveAndStirrer: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['glazed_donut_box', 'artisan_croissant_plate', 'iced_matcha_latte', 'cafe_espresso_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const roastTheme = pick(options.roastTheme, ['classic_kraft', 'matcha_cream', 'mocha_gold', 'midnight_roast'], 'classic_kraft');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.28, 0.46, 0.36);
    const lidStyle = pick(options.lidStyle, ['dome_sip', 'whipped_dome'], 'dome_sip');
    const hasSleeveAndStirrer = options.hasSleeveAndStirrer !== undefined ? Boolean(options.hasSleeveAndStirrer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ roastTheme, accentColor, cupHeight, lidStyle, hasSleeveAndStirrer, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_kraft: { cup: '#FFF6E5', sleeve: '#B58252', lid: '#F4F1EA', accent: '#3B8C5A', crema: '#4E2A14', cream: '#FFF9EE', drizzle: '#B86B24', coaster: '#8E623B', bean: '#3D2010', label: 'HOUSE ROAST' },
        matcha_cream: { cup: '#F7FBF2', sleeve: '#A9C492', lid: '#F9FBF7', accent: '#3E8E4B', crema: '#5C9E4A', cream: '#FFFBF2', drizzle: '#3D7A36', coaster: '#9C734B', bean: '#2E5E2A', label: 'UJI MATCHA' },
        mocha_gold: { cup: '#F5E8D6', sleeve: '#6B4429', lid: '#2C2927', accent: '#D4A24C', crema: '#3A1E10', cream: '#FCEFD8', drizzle: '#592B14', coaster: '#6E4726', bean: '#2B150A', label: 'GOLD MOCHA' },
        midnight_roast: { cup: '#2B313B', sleeve: '#4A382B', lid: '#1F232A', accent: '#FF9E2C', crema: '#2B160B', cream: '#F5EBD8', drizzle: '#D97B29', coaster: '#4B3A2E', bean: '#241208', label: 'NIGHT BREW' }
    };
    const pal = PALETTES[roastTheme] || PALETTES.classic_kraft;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        coasterH: 0.018 * S,
        rCoaster: 0.165 * S,
        cupH: cupHeight * S,
        rBot: 0.088 * S,
        rTop: 0.124 * S,
        lipH: 0.014 * S,
        sleeveBotFrac: 0.24,
        sleeveTopFrac: 0.74,
        lidSkirtH: 0.022 * S,
        lidCrownH: 0.044 * S,
        domeH: 0.095 * S,
        rMedallion: 0.044 * S,
        rStraw: 0.011 * S,
        wallSlopeRad: Math.atan2((0.124 - 0.088) * S, cupHeight * S),
        cupBaseY: 0.016 * S,
        cupTopY: 0.016 * S + cupHeight * S,
        cupMidY: 0.016 * S + cupHeight * S * 0.50
    });

    const evalCupR = (yWorld) => {
        const u = Math.max(0, Math.min(1, (yWorld - L.cupBaseY) / L.cupH));
        return L.rBot + (L.rTop - L.rBot) * u;
    };

    const matCoaster = makeMat('mat_coffee_coaster', 'wood_natural', {
        color: pal.coaster, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_coffee_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCup = makeMat('mat_coffee_cup', 'primary_surface', {
        color: pal.cup, roughness: 0.56, metalness: 0.02, aoMode: 'warm', aoBottom: 0.86
    });
    const matSleeve = makeMat('mat_coffee_sleeve', 'cloth_accent', {
        color: pal.sleeve, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLid = makeMat('mat_coffee_lid', 'secondary_trim', {
        color: pal.lid, roughness: 0.34, metalness: 0.04, aoMode: 'warm'
    });
    const matCrema = makeMat('mat_coffee_crema', 'organic_skin', {
        color: pal.crema, roughness: 0.14, metalness: 0.04, aoMode: 'warm'
    });
    const matCream = makeMat('mat_coffee_whipped', 'organic_skin', {
        color: pal.cream, roughness: 0.36, metalness: 0.02, aoMode: 'warm', aoBottom: 0.88
    });
    const matDrizzle = makeMat('mat_coffee_drizzle', 'organic_skin', {
        color: pal.drizzle, roughness: 0.12, metalness: 0.05, aoMode: 'warm'
    });
    const matBean = makeMat('mat_coffee_bean', 'organic_skin', {
        color: pal.bean, roughness: 0.22, metalness: 0.04, aoMode: 'warm'
    });
    const matWoodStir = makeMat('mat_coffee_stirrer', 'wood_natural', {
        color: '#D8B486', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matSugar = makeMat('mat_coffee_sugar', 'cloth_accent', {
        color: '#EFE4D2', roughness: 0.78, metalness: 0.0
    });
    const matDomeGlass = makeMat('mat_coffee_dome_glass', 'glass_clear', {
        color: '#EEF8FF', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matAccent = makeMat('mat_coffee_accent', 'emissive_core', {
        color: accentHex, roughness: 0.28, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.08,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matSteam = makeMat('mat_coffee_steam', 'emissive_core', {
        color: '#FFF8EE', roughness: 0.42, metalness: 0.0,
        emissive: '#FFCC80', emissiveIntensity: nightMode ? 0.85 : 0.06,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.06,
        nightEmissive: '#FFCC80', nightEmissiveIntensity: 0.85, nightUseAccent: false
    });

    const matLogoDecal = makeCanvasDecal('mat_coffee_logo_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFFDF8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = accentHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.save();
        ctx.translate(cx, cy - h * 0.02);
        ctx.rotate(-0.28);
        ctx.beginPath();
        ctx.ellipse(0, 0, w * 0.14, h * 0.19, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.16);
        ctx.bezierCurveTo(-w * 0.05, -h * 0.04, w * 0.05, h * 0.04, 0, h * 0.16);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `700 ${Math.round(w * 0.082)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, cx, cy + h * 0.23, w * 0.54);
    }, {
        size: 512, roughness: 0.42, metalness: 0.04, clipCircle: true, transparent: true,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.0,
        nightEmissive: accentHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matBackDecal = makeCanvasDecal('mat_coffee_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FCF7EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = w * 0.028;
        ctx.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);

        const rows = ['DECAF', 'SHOTS', 'SYRUP', 'MILK', 'CUSTOM'];
        ctx.fillStyle = '#3E2716';
        ctx.font = `700 ${Math.round(h * 0.085)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < rows.length; i++) {
            const ry = h * (0.19 + i * 0.155);
            ctx.strokeStyle = '#5A3A22';
            ctx.lineWidth = w * 0.018;
            ctx.strokeRect(w * 0.13, ry - h * 0.048, w * 0.14, h * 0.095);
            if (i === 1 || i === 3) {
                ctx.strokeStyle = accentHex;
                ctx.lineWidth = w * 0.026;
                ctx.beginPath();
                ctx.moveTo(w * 0.15, ry);
                ctx.lineTo(w * 0.19, ry + h * 0.032);
                ctx.lineTo(w * 0.26, ry - h * 0.035);
                ctx.stroke();
            }
            ctx.fillText(rows[i], w * 0.33, ry, w * 0.54);
        }
    }, { width: 256, height: 320, roughness: 0.72, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.roastTheme] || PALETTES.classic_kraft;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_coffee_cup) matByName.mat_coffee_cup.color.set(p.cup);
        if (matByName.mat_coffee_sleeve) matByName.mat_coffee_sleeve.color.set(p.sleeve);
        if (matByName.mat_coffee_lid) matByName.mat_coffee_lid.color.set(p.lid);
        if (matByName.mat_coffee_crema) matByName.mat_coffee_crema.color.set(p.crema);
        if (matByName.mat_coffee_whipped) matByName.mat_coffee_whipped.color.set(p.cream);
        if (matByName.mat_coffee_drizzle) matByName.mat_coffee_drizzle.color.set(p.drizzle);
        if (matByName.mat_coffee_coaster) matByName.mat_coffee_coaster.color.set(p.coaster);
        if (matByName.mat_coffee_bean) matByName.mat_coffee_bean.color.set(p.bean);
        if (matByName.mat_coffee_accent) {
            matByName.mat_coffee_accent.color.set(aHex);
            setDayEmissive(matByName.mat_coffee_accent, aHex, 0.08);
            setNightEmissive(matByName.mat_coffee_accent, aHex, 1.15);
        }
        if (matByName.mat_coffee_logo_decal) {
            setDayEmissive(matByName.mat_coffee_logo_decal, aHex, 0.0);
            setNightEmissive(matByName.mat_coffee_logo_decal, aHex, 0.55);
        }
    });

    // 1. Grounded Cork Coaster Plinth & Brass Trim Ring
    const coasterGeo = makeLatheProfile([
        [0, 0],
        [L.rCoaster * 0.96, 0],
        [L.rCoaster, 0.004 * S],
        [L.rCoaster, L.coasterH - 0.004 * S],
        [L.rCoaster * 0.95, L.coasterH],
        [L.rBot * 1.08, L.coasterH],
        [L.rBot * 1.04, L.coasterH - 0.003 * S],
        [0, L.coasterH - 0.003 * S]
    ], 24);
    const coasterMesh = markNamedPart(makeMesh('coffee_coaster_base', coasterGeo, matCoaster));
    animGroup.add(coasterMesh);
    coasterGeo.dispose();

    const coasterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoaster * 0.965, 0.004 * S],
        [L.rCoaster + 0.004 * S, 0.006 * S],
        [L.rCoaster + 0.004 * S, L.coasterH - 0.005 * S],
        [L.rCoaster * 0.965, L.coasterH - 0.003 * S]
    ], 24));
    animGroup.add(makeMesh('coffee_coaster_rim', coasterRimGeo, matBrass));
    coasterRimGeo.dispose();

    // 2. Primary Takeaway Paper Cup Body, Rolled Lip & Back Seam
    const cupGeo = makeLatheProfile([
        [0, L.cupBaseY],
        [L.rBot * 0.92, L.cupBaseY],
        [L.rBot, L.cupBaseY + 0.008 * S],
        [L.rTop * 0.985, L.cupTopY - L.lipH * 0.6],
        [L.rTop, L.cupTopY],
        [L.rTop * 0.88, L.cupTopY],
        [L.rTop * 0.86, L.cupTopY - 0.022 * S],
        [0, L.cupTopY - 0.022 * S]
    ], 24);
    const cupMesh = markNamedPart(makeMesh('coffee_cup_body', cupGeo, matCup));
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const lipGeo = makeLatheProfile([
        [L.rTop * 0.95, L.cupTopY - L.lipH],
        [L.rTop + 0.009 * S, L.cupTopY - L.lipH * 0.65],
        [L.rTop + 0.010 * S, L.cupTopY - L.lipH * 0.2],
        [L.rTop + 0.003 * S, L.cupTopY + 0.003 * S],
        [L.rTop * 0.94, L.cupTopY + 0.002 * S]
    ], 24);
    animGroup.add(makeMesh('coffee_cup_lip_roll', lipGeo, matCup));
    lipGeo.dispose();

    // Subtle vertical paper seam along -Z back for back_34 fidelity
    const seamPts = [
        [0, L.cupBaseY + 0.012 * S, -(evalCupR(L.cupBaseY + 0.012 * S) + 0.0015 * S)],
        [0, L.cupTopY - 0.016 * S, -(evalCupR(L.cupTopY - 0.016 * S) + 0.0015 * S)]
    ];
    const seamGeo = makeTaperedTube(seamPts, 0.0035 * S, 6, 6, { profile: 'strap', aspect: 0.4 });
    animGroup.add(makeMesh('coffee_cup_seam_strip', seamGeo, matLid));
    seamGeo.dispose();

    // Opaque glossy crema liquid surface seated inside cup top
    const cremaGeo = makeLatheProfile([
        [0, L.cupTopY - 0.018 * S],
        [L.rTop * 0.88, L.cupTopY - 0.018 * S],
        [L.rTop * 0.88, L.cupTopY - 0.006 * S],
        [L.rTop * 0.60, L.cupTopY - 0.004 * S],
        [0, L.cupTopY - 0.005 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('coffee_liquid_surface', cremaGeo, matCrema)));
    cremaGeo.dispose();

    // 3. Optional Corrugated Kraft Sleeve & Ribbed Fluting
    const sleeveBotY = L.cupBaseY + L.cupH * L.sleeveBotFrac;
    const sleeveTopY = L.cupBaseY + L.cupH * L.sleeveTopFrac;
    const sleeveExtraR = hasSleeveAndStirrer ? 0.0075 * S : 0;

    if (hasSleeveAndStirrer) {
        const rSlBot = evalCupR(sleeveBotY);
        const rSlTop = evalCupR(sleeveTopY);
        const sleeveGeo = makeLatheProfile([
            [rSlBot - 0.002 * S, sleeveBotY],
            [rSlBot + 0.007 * S, sleeveBotY + 0.003 * S],
            [rSlTop + 0.0075 * S, sleeveTopY - 0.003 * S],
            [rSlTop - 0.002 * S, sleeveTopY]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('coffee_kraft_sleeve', sleeveGeo, matSleeve)));
        sleeveGeo.dispose();

        // Tactile corrugated flutes around sleeve (skipping front medallion & back label zones)
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
            if (Math.abs(Math.cos(ang)) < 0.35 && Math.sin(ang) > 0.7) continue;
            if (Math.abs(Math.cos(ang)) < 0.35 && Math.sin(ang) < -0.7) continue;
            const sx = Math.cos(ang), sz = Math.sin(ang);
            const rb = rSlBot + 0.0085 * S;
            const rt = rSlTop + 0.009 * S;
            const ribGeo = makeTaperedTube(
                [[sx * rb, sleeveBotY + 0.008 * S, sz * rb], [sx * rt, sleeveTopY - 0.008 * S, sz * rt]],
                0.0042 * S, 6, 6, { profile: 'd_trim', aspect: 0.7 }
            );
            animGroup.add(makeMesh(`coffee_sleeve_rib_${i + 1}`, ribGeo, matSleeve));
            ribGeo.dispose();
        }
    }

    // 4. Front +Z Embossed Cafe Medallion + 512px Circular Decal
    const medPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.008 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }));
    const medMesh = markNamedPart(makeMesh('coffee_cup_logo_medallion', medGeo, matBrass));
    const rFrontMid = evalCupR(L.cupMidY) + sleeveExtraR;
    medMesh.position.set(0, L.cupMidY, rFrontMid + 0.002 * S);
    medMesh.rotation.x = -L.wallSlopeRad;
    animGroup.add(medMesh);
    medGeo.dispose();

    const medDiam = L.rMedallion * 2;
    mountSurfaceDecal('coffee_cup_logo_decal', medMesh, matLogoDecal, [medDiam * 0.88, medDiam * 0.88], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Back -Z Barista Order Checklist Plaque + Decal (back_34 polish)
    const backW = 0.064 * S, backH = 0.082 * S;
    const backPlaqueGeo = makeRoundedBox(backW, backH, 0.008 * S, 0.003 * S, 2, 2.4);
    const backPlaque = markNamedPart(makeMesh('coffee_back_label_plaque', backPlaqueGeo, matCup));
    backPlaque.position.set(0, L.cupMidY, -(rFrontMid + 0.002 * S));
    backPlaque.rotation.x = L.wallSlopeRad;
    animGroup.add(backPlaque);
    backPlaqueGeo.dispose();

    mountSurfaceDecal('coffee_back_checklist_decal', backPlaque, matBackDecal, [backW * 0.88, backH * 0.88], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045
    });

    // 5. Lid Assembly: Classic Tiered Sip Lid OR Clear Whipped-Cream Dome Lid
    const lidBaseY = L.cupTopY - 0.008 * S;
    const lidSkirtGeo = makeLatheProfile([
        [L.rTop + 0.004 * S, lidBaseY],
        [L.rTop + 0.015 * S, lidBaseY + 0.003 * S],
        [L.rTop + 0.016 * S, lidBaseY + L.lidSkirtH],
        [L.rTop + 0.005 * S, lidBaseY + L.lidSkirtH + 0.004 * S],
        [L.rTop * 0.90, lidBaseY + L.lidSkirtH + 0.002 * S],
        [L.rTop * 0.90, lidBaseY + 0.006 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('coffee_lid_skirt', lidSkirtGeo, matLid)));
    lidSkirtGeo.dispose();

    const lidStepY = lidBaseY + L.lidSkirtH;

    if (lidStyle === 'dome_sip') {
        const crownTopY = lidStepY + L.lidCrownH;
        const crownGeo = makeLatheProfile([
            [0, lidStepY + 0.008 * S],
            [L.rTop * 0.98, lidStepY + 0.004 * S],
            [L.rTop * 1.03, lidStepY + 0.010 * S],
            [L.rTop * 0.92, crownTopY - 0.004 * S],
            [L.rTop * 0.86, crownTopY],
            [L.rTop * 0.72, crownTopY],
            [L.rTop * 0.68, crownTopY - 0.012 * S],
            [0, crownTopY - 0.012 * S]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('coffee_lid_crown', crownGeo, matLid)));
        crownGeo.dispose();

        // Outer lid lip ridge
        const lidRidgeGeo = makeLatheProfile([
            [L.rTop * 0.70, crownTopY - 0.003 * S],
            [L.rTop * 0.88, crownTopY - 0.003 * S],
            [L.rTop * 0.88, crownTopY + 0.005 * S],
            [L.rTop * 0.74, crownTopY + 0.005 * S]
        ], 24);
        animGroup.add(makeMesh('coffee_lid_rim_ridge', lidRidgeGeo, matLid));
        lidRidgeGeo.dispose();

        // Front +Z Sip Well & Recessed Dark Aperture
        const sipWellGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.3);
        const sipWell = makeMesh('coffee_lid_sip_well', sipWellGeo, matBean);
        sipWell.position.set(0, crownTopY + 0.001 * S, L.rTop * 0.76);
        animGroup.add(sipWell);
        sipWellGeo.dispose();

        // Back -Z Breather Vent Nub (top_down & back_34 detail)
        const ventGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.2);
        const ventMesh = makeMesh('coffee_lid_vent_pin', ventGeo, matLid);
        ventMesh.position.set(0, crownTopY - 0.009 * S, -L.rTop * 0.42);
        animGroup.add(ventMesh);
        ventGeo.dispose();

        // Chunky Splash-Stopper Plug Stick seated in Sip Well
        const plugStemGeo = makeRoundedBox(0.012 * S, 0.054 * S, 0.007 * S, 0.0025 * S, 2, 2.3);
        const plugStem = markNamedPart(makeMesh('coffee_lid_sip_plug', plugStemGeo, matAccent));
        plugStem.position.set(0, crownTopY + 0.022 * S, L.rTop * 0.76);
        plugStem.rotation.x = 0.08;
        animGroup.add(plugStem);
        plugStemGeo.dispose();

        const plugFinialGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.2, scaleY: 0.88, scaleZ: 0.65, seed: 11 });
        const plugFinial = makeMesh('coffee_plug_finial', plugFinialGeo, matAccent);
        plugFinial.position.set(0, crownTopY + 0.052 * S, L.rTop * 0.76 + 0.004 * S);
        animGroup.add(plugFinial);
        plugFinialGeo.dispose();

        // Stylized Floating Steam Wisps (explicit allowFloat)
        const steam1Geo = makeTaperedTube([
            [-0.012 * S, crownTopY + 0.030 * S, 0.010 * S],
            [-0.024 * S, crownTopY + 0.065 * S, 0.018 * S],
            [-0.006 * S, crownTopY + 0.102 * S, 0.004 * S],
            [-0.016 * S, crownTopY + 0.132 * S, -0.006 * S]
        ], [0.005 * S, 0.011 * S, 0.009 * S, 0.003 * S], 12, 8);
        const steam1 = makeMesh('coffee_steam_curl_1', steam1Geo, matSteam, false);
        steam1.userData.allowFloat = true;
        animGroup.add(steam1);
        steam1Geo.dispose();

        const steam2Geo = makeTaperedTube([
            [0.020 * S, crownTopY + 0.042 * S, -0.012 * S],
            [0.032 * S, crownTopY + 0.078 * S, -0.004 * S],
            [0.014 * S, crownTopY + 0.112 * S, 0.008 * S]
        ], [0.004 * S, 0.009 * S, 0.003 * S], 10, 8);
        const steam2 = makeMesh('coffee_steam_curl_2', steam2Geo, matSteam, false);
        steam2.userData.allowFloat = true;
        animGroup.add(steam2);
        steam2Geo.dispose();
    } else {
        // Whipped Cream 3-Tier Swirl Rosette (opaque satin inside clear dome)
        const whipY0 = lidStepY - 0.006 * S;
        const wBaseGeo = makeSmoothBlob(L.rTop * 0.78, { wSeg: 14, hSeg: 10, amp: 0.11, freq: 4.0, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 3 });
        const wBase = markNamedPart(makeMesh('coffee_whipped_base', wBaseGeo, matCream));
        wBase.position.set(0, whipY0 + 0.022 * S, 0);
        animGroup.add(wBase);
        wBaseGeo.dispose();

        const wMidGeo = makeSmoothBlob(L.rTop * 0.56, { wSeg: 12, hSeg: 8, amp: 0.12, freq: 4.5, scaleX: 1.0, scaleY: 0.66, scaleZ: 1.0, seed: 7 });
        const wMid = makeMesh('coffee_whipped_mid', wMidGeo, matCream);
        wMid.position.set(0.004 * S, whipY0 + 0.054 * S, -0.004 * S);
        animGroup.add(wMid);
        wMidGeo.dispose();

        const wPeakGeo = makeLatheProfile([
            [0, whipY0 + 0.064 * S],
            [L.rTop * 0.34, whipY0 + 0.066 * S],
            [L.rTop * 0.18, whipY0 + 0.088 * S],
            [0.006 * S, whipY0 + 0.104 * S],
            [0, whipY0 + 0.106 * S]
        ], 14);
        const wPeak = makeMesh('coffee_whipped_peak', wPeakGeo, matCream);
        wPeak.rotation.z = -0.14;
        animGroup.add(wPeak);
        wPeakGeo.dispose();

        // Glossy Caramel / Matcha Drizzle Ribbons over Whipped Cream
        for (let d = 0; d < 2; d++) {
            const dPts = [];
            const offA = d * Math.PI;
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const a = offA + t * Math.PI * 1.65;
                const r = L.rTop * (0.68 - t * 0.44);
                const y = whipY0 + 0.022 * S + t * 0.064 * S;
                dPts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
            }
            const dGeo = makeTaperedTube(dPts, [0.0055 * S, 0.007 * S, 0.0045 * S], 14, 6);
            animGroup.add(makeMesh(`coffee_caramel_drizzle_${d + 1}`, dGeo, matDrizzle));
            dGeo.dispose();
        }

        // Clear Domed Cafe Lid (FrontSide, depthWrite: false, open straw aperture)
        const domeGeo = makeLatheProfile([
            [L.rTop * 1.03, lidStepY],
            [L.rTop * 1.02, lidStepY + L.domeH * 0.25],
            [L.rTop * 0.90, lidStepY + L.domeH * 0.62],
            [L.rTop * 0.60, lidStepY + L.domeH * 0.90],
            [L.rTop * 0.26, lidStepY + L.domeH],
            [L.rTop * 0.22, lidStepY + L.domeH - 0.004 * S]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('coffee_clear_dome_lid', domeGeo, matDomeGlass, false)));
        domeGeo.dispose();

        // Dome Top Collar Ring
        const domeHoleRingGeo = makeLatheProfile([
            [L.rTop * 0.22, lidStepY + L.domeH - 0.003 * S],
            [L.rTop * 0.29, lidStepY + L.domeH - 0.002 * S],
            [L.rTop * 0.29, lidStepY + L.domeH + 0.004 * S],
            [L.rTop * 0.22, lidStepY + L.domeH + 0.004 * S]
        ], 16);
        animGroup.add(makeMesh('coffee_dome_aperture_rim', domeHoleRingGeo, matLid));
        domeHoleRingGeo.dispose();

        // Chunky Angled Cafe Straw + Accent Stripes
        const strawPts = [
            [-0.012 * S, lidStepY + 0.006 * S, 0.008 * S],
            [0.014 * S, lidStepY + L.domeH + 0.095 * S, -0.010 * S]
        ];
        const strawGeo = makeTaperedTube(strawPts, L.rStraw, 10, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('coffee_striped_straw', strawGeo, matLid)));
        strawGeo.dispose();

        for (let sIdx = 0; sIdx < 3; sIdx++) {
            const t = 0.56 + sIdx * 0.14;
            const px = -0.012 * S + 0.026 * S * t;
            const py = lidStepY + 0.006 * S + (L.domeH + 0.089 * S) * t;
            const pz = 0.008 * S - 0.018 * S * t;
            const bandGeo = makeLatheProfile([
                [L.rStraw * 0.96, -0.005 * S], [L.rStraw * 1.12, -0.004 * S],
                [L.rStraw * 1.12, 0.004 * S], [L.rStraw * 0.96, 0.005 * S]
            ], 12);
            const band = makeMesh(`coffee_straw_stripe_${sIdx + 1}`, bandGeo, matAccent);
            band.position.set(px, py, pz);
            band.rotation.set(-0.08, 0, -0.13);
            animGroup.add(band);
            bandGeo.dispose();
        }
    }

    // 6. Optional Wooden Stirrer Stick tucked neatly into lid / coaster side
    if (hasSleeveAndStirrer) {
        const stirGeo = makeRoundedBox(0.012 * S, 0.092 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
        const stir = markNamedPart(makeMesh('coffee_wooden_stirrer', stirGeo, matWoodStir));
        if (lidStyle === 'dome_sip') {
            stir.position.set(0.036 * S, lidStepY + L.lidCrownH + 0.022 * S, 0.020 * S);
            stir.rotation.set(0.18, 0.4, -0.24);
        } else {
            stir.position.set(-L.rCoaster * 0.66, L.coasterH + 0.004 * S, L.rCoaster * 0.42);
            stir.rotation.set(Math.PI * 0.5, 0.0, 0.58);
        }
        animGroup.add(stir);
        stirGeo.dispose();
    }

    // 7. Coaster Narrative Props: Sugar Packets & Glossy Roasted Coffee Beans (embedded cleanly on coaster top)
    const sugarSpecs = [
        { name: 'coffee_side_sugar_packet_1', x: 0.108 * S, z: 0.068 * S, rotY: -0.52, tiltZ: 0.03 },
        { name: 'coffee_side_sugar_packet_2', x: 0.114 * S, z: 0.056 * S, rotY: -0.34, tiltZ: -0.02 }
    ];
    sugarSpecs.forEach((sp, idx) => {
        const pGeo = makeRoundedBox(0.048 * S, 0.008 * S, 0.030 * S, 0.003 * S, 2, 2.4);
        const pMesh = makeMesh(sp.name, pGeo, idx === 0 ? matSugar : matSleeve);
        pMesh.position.set(sp.x, L.coasterH + 0.002 * S + idx * 0.0075 * S, sp.z);
        pMesh.rotation.set((rand() - 0.5) * 0.04, sp.rotY, sp.tiltZ);
        animGroup.add(pMesh);
        pGeo.dispose();
    });

    const beanSpecs = [
        { name: 'coffee_roast_bean_1', x: -0.106 * S, z: 0.072 * S, rotY: 0.45 },
        { name: 'coffee_roast_bean_2', x: -0.092 * S, z: 0.098 * S, rotY: -0.78 }
    ];
    beanSpecs.forEach((bp, idx) => {
        const bGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.92, seed: 19 + idx * 5 });
        const bMesh = makeMesh(bp.name, bGeo, matBean);
        bMesh.position.set(bp.x, L.coasterH + 0.006 * S, bp.z);
        bMesh.rotation.set((rand() - 0.5) * 0.08, bp.rotY, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
        bGeo.dispose();
    });

    // 8. Standard Pickup Socket & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.cupMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([cupMesh], { name: 'col_coffee_cup', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider([coasterMesh], { name: 'col_coffee_coaster', type: 'box', parentNode: animGroup, layer: 'pickup' });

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