// Asset: butcher_chopping_block | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide drawer)
// Heavy end-grain butcher block workstation with forged iron bands, sliding cutlery drawer, cleaver, side rack & lower shelf.

export const meta = {
    id: 'butcher_chopping_block',
    name: 'Butcher Chopping Block',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_prep', 'openable_drawer', 'surface_placement', 'tool_storage'],
    sceneTags: ['butcher_block', 'chopping_block', 'kitchen', 'tavern', 'furniture', 'wood', 'cleaver', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maple_iron', options: ['maple_iron', 'walnut_brass', 'oak_tavern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        blockWidth: { type: 'number', group: 'proportion', default: 0.86, min: 0.70, max: 1.08, step: 0.06 },
        hasCleaverAndRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Maple & Forged Iron', values: { colorway: 'maple_iron', accentColor: '', blockWidth: 0.86, hasCleaverAndRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Prep Block', values: { colorway: 'oak_tavern', accentColor: '', blockWidth: 0.72, hasCleaverAndRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Butcher Station', values: { colorway: 'walnut_brass', accentColor: '', blockWidth: 1.06, hasCleaverAndRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Kitchen Prep', values: { colorway: 'maple_iron', accentColor: '#FF9E2C', blockWidth: 0.82, hasCleaverAndRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Walnut Island', values: { colorway: 'walnut_brass', accentColor: '#FFF2A6', blockWidth: 0.96, hasCleaverAndRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['butcher_cleaver_set', 'rustic_spice_rack', 'cast_iron_prep_pot', 'wooden_bar_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maple_iron', 'walnut_brass', 'oak_tavern'], 'maple_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const blockWidth = clamp(options.blockWidth, 0.70, 1.08, 0.86);
    const hasCleaverAndRack = options.hasCleaverAndRack !== undefined ? Boolean(options.hasCleaverAndRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, blockWidth, hasCleaverAndRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        maple_iron: {
            topWood: '#D2A56E', frameWood: '#7C4F2B', iron: '#343A42',
            brass: '#D4A24C', steel: '#BCC8D4', cloth: '#C93B4B',
            ceramic: '#EFE6D5', glow: '#FF9E2C'
        },
        walnut_brass: {
            topWood: '#8E5E36', frameWood: '#52331C', iron: '#2A2F36',
            brass: '#DFB15B', steel: '#C4D0DC', cloth: '#3B6E5A',
            ceramic: '#E4DCD0', glow: '#FFB84D'
        },
        oak_tavern: {
            topWood: '#B5834C', frameWood: '#643E20', iron: '#3A3E44',
            brass: '#C4903E', steel: '#AEB9C4', cloth: '#2F5FA8',
            ceramic: '#DED4C3', glow: '#FF8C32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.maple_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const blockW = blockWidth * S;
    const blockD = 0.64 * S;
    const blockH = 0.84 * S;
    const topThick = 0.165 * S;
    const apronH = 0.155 * S;
    const frameW = blockW - 0.06 * S;
    const frameD = blockD - 0.06 * S;
    const legInsetX = frameW * 0.5 - 0.045 * S;
    const legInsetZ = frameD * 0.5 - 0.045 * S;
    const slabBotY = blockH - topThick;
    const apronY = slabBotY - apronH * 0.5 + 0.008 * S;
    const shelfY = 0.19 * S;
    const shelfThick = 0.026 * S;
    const drawerW = frameW - 0.17 * S;
    const drawerH = apronH - 0.030 * S;
    const drawerD = frameD - 0.10 * S;

    const L = strictLayout({
        S, blockW, blockD, blockH, topThick, slabBotY,
        apronH, apronY, frameW, frameD, legInsetX, legInsetZ,
        legH: slabBotY + 0.014 * S,
        shelfY, shelfThick,
        drawerW, drawerH, drawerD,
        drawerStroke: 0.28 * S
    });

    const matTopWood = makeMat('mat_block_top', 'wood_natural', {
        color: pal.topWood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matFrameWood = makeMat('mat_block_frame', 'primary_surface', {
        color: pal.frameWood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_block_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_block_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_block_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_block_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_block_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.30, metalness: 0.04
    });
    const matGlow = makeMat('mat_block_worklight', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matEndGrain = makeCanvasDecal('decal_endgrain_top', (ctx, w, h) => {
        ctx.fillStyle = pal.topWood;
        ctx.fillRect(0, 0, w, h);
        const cols = 8, rows = 6;
        const cw = w / cols, ch = h / rows;
        const shades = ['rgba(255,244,224,0.14)', 'rgba(92,52,20,0.12)', 'rgba(130,78,32,0.08)', 'rgba(255,232,196,0.10)'];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = shades[(r * 3 + c * 5) % shades.length];
                ctx.fillRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);
                ctx.strokeStyle = 'rgba(72,40,16,0.22)';
                ctx.lineWidth = 2;
                ctx.strokeRect(c * cw + 1, r * ch + 1, cw - 2, ch - 2);
                ctx.strokeStyle = 'rgba(84,48,20,0.11)';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.arc(c * cw + cw * 0.5, r * ch + ch * 0.5, Math.min(cw, ch) * 0.28, 0.2, Math.PI * 1.65);
                ctx.stroke();
            }
        }
        ctx.strokeStyle = 'rgba(66,36,14,0.45)';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = 'rgba(255,238,210,0.25)';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = 'rgba(64,34,14,0.26)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 18; i++) {
            const x0 = w * (0.24 + (i % 6) * 0.09);
            const y0 = h * (0.30 + Math.floor(i / 6) * 0.14);
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x0 + 28 + (i % 3) * 14, y0 + ((i % 2) ? 9 : -7));
            ctx.stroke();
        }
    }, { width: 512, height: 384, roughness: 0.76, metalness: 0.02, transparent: true });

    const matPlaqueDecal = makeCanvasDecal('decal_makers_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B241C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB15B';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F6DFA4';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BUTCHER BLOCK', w * 0.5, h * 0.42, w - 44);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#C99A44';
        ctx.fillText('EST. 1894 • END-GRAIN', w * 0.5, h * 0.74, w - 44);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maple_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_block_top) matByName.mat_block_top.color.set(p.topWood);
        if (matByName.mat_block_frame) matByName.mat_block_frame.color.set(p.frameWood);
        if (matByName.mat_block_iron) matByName.mat_block_iron.color.set(p.iron);
        if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
        if (matByName.mat_block_cloth) matByName.mat_block_cloth.color.set(p.cloth);
        if (matByName.mat_block_ceramic) matByName.mat_block_ceramic.color.set(p.ceramic);
        if (matByName.mat_block_worklight) {
            matByName.mat_block_worklight.color.set(g);
            setDayEmissive(matByName.mat_block_worklight, g, 0.15);
            setNightEmissive(matByName.mat_block_worklight, g, 1.45);
        }
    });

    // 1. Primary Mass: Thick End-Grain Butcher Slab + End-Grain Top Decal
    const topMesh = markNamedPart(makeMesh(
        'block_slab_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.topThick, L.blockD, 0.018 * S, 2, smooth)),
        matTopWood
    ));
    topMesh.position.set(0, L.blockH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    mountSurfaceDecal('block_endgrain_surface', topMesh, matEndGrain, [L.blockW * 0.90, L.blockD * 0.88], {
        face: '+y', surfaceOffset: 0.0045 * S
    });

    // 2. Heavy Forged Iron Tension Bands + Corner Plates & Chunky Bolts
    const bandH = 0.022 * S;
    const bandProtrude = 0.008 * S;
    const bandOffsets = [L.topThick * 0.26, -L.topThick * 0.26];
    for (const [bi, dy] of bandOffsets.entries()) {
        const by = L.blockH - L.topThick * 0.5 + dy;
        const bandFB = makeMesh(
            `block_iron_band_fb_${bi}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + bandProtrude * 2, bandH, L.blockD + bandProtrude * 2, 0.005 * S, 1, 2.5)),
            matIron
        );
        bandFB.position.set(0, by, 0);
        animGroup.add(bandFB);
    }

    const rBolt = 0.0095 * S;
    const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt, 0.008 * S], [rBolt * 0.65, 0.013 * S], [0, 0.013 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cornerStrap = makeMesh(
                `block_corner_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.topThick * 0.78, 0.052 * S, 0.006 * S, 1, 2.5)),
                matIron
            );
            cornerStrap.position.set(
                sx * (L.blockW * 0.5 - 0.016 * S),
                L.blockH - L.topThick * 0.5,
                sz * (L.blockD * 0.5 - 0.016 * S)
            );
            animGroup.add(cornerStrap);

            for (const [bi, dy] of bandOffsets.entries()) {
                const boltZ = makeMesh(`block_bolt_z_${tag}_${bi}`, boltGeo, matBrass);
                boltZ.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                boltZ.position.set(sx * (L.blockW * 0.5 - 0.022 * S), L.blockH - L.topThick * 0.5 + dy, sz * (L.blockD * 0.5 + bandProtrude));
                const boltX = makeMesh(`block_bolt_x_${tag}_${bi}`, boltGeo, matBrass);
                boltX.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                boltX.position.set(sx * (L.blockW * 0.5 + bandProtrude), L.blockH - L.topThick * 0.5 + dy, sz * (L.blockD * 0.5 - 0.022 * S));
                animGroup.add(boltZ, boltX);
            }
        }
    }
    boltGeo.dispose();

    // Front Maker's Brass Plaque (strictly proud of front slab face)
    const plaqueW = 0.22 * S, plaqueH = 0.055 * S, plaqueD = 0.012 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'block_makers_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, topMesh, '+z', -0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('block_makers_plaque_face', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045 * S
    });

    // 3. Apron Frame, Recessed Back Panel + Rear Utensil Rail (BACK 3/4 polish)
    const apronBack = markNamedPart(makeMesh(
        'block_apron_back',
        makeRecessedPanel(L.frameW - 0.08 * S, L.apronH, 0.036 * S, 0.024 * S, 0.016 * S, 0.005 * S),
        matFrameWood
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.frameD * 0.5 + 0.028 * S);
    animGroup.add(apronBack);

    // Rear utensil bar & 3 iron hooks on -Z face
    const rearBarZ = -L.frameD * 0.5 - 0.014 * S;
    const rearBarY = L.apronY + 0.012 * S;
    const rearBarHalf = L.frameW * 0.30;
    makeStrutBetween('rear_utensil_bar', [-rearBarHalf, rearBarY, rearBarZ], [rearBarHalf, rearBarY, rearBarZ], 0.009 * S, matIron, { parent: animGroup, embed: 0.006 * S });
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rear_bar_bracket_${sx > 0 ? 'l' : 'r'}`, [sx * rearBarHalf, rearBarY, rearBarZ], [sx * rearBarHalf, rearBarY, -L.frameD * 0.5 + 0.025 * S], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    }
    const hookGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.006 * S, 0.036 * S], [0, 0.042 * S]], 8);
    for (let hi = -1; hi <= 1; hi++) {
        const hook = makeMesh(`rear_utensil_hook_${hi + 1}`, hookGeo, matBrass);
        hook.position.set(hi * rearBarHalf * 0.55, rearBarY - 0.038 * S, rearBarZ - 0.004 * S);
        animGroup.add(hook);
    }
    hookGeo.dispose();

    // Side aprons & front drawer frame stiles
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `block_apron_side_${tag}`,
            makeRecessedPanel(0.036 * S, L.apronH, L.frameD - 0.08 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrameWood
        );
        sideApron.position.set(sgn * (L.frameW * 0.5 - 0.028 * S), L.apronY, 0);
        animGroup.add(sideApron);

        const frontStile = makeMesh(
            `block_apron_stile_${tag}`,
            makeRoundedBox(0.055 * S, L.apronH, 0.034 * S, 0.005 * S, 1, 2.5),
            matFrameWood
        );
        frontStile.position.set(sgn * (L.frameW * 0.5 - 0.052 * S), L.apronY, L.frameD * 0.5 - 0.028 * S);
        animGroup.add(frontStile);
    }

    // Under-slab recessed brass-housed worklight bar (localized nightMode accent)
    const lightW = L.frameW * 0.52;
    const lightHousing = makeMesh('block_worklight_housing', makeRoundedBox(lightW + 0.02 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.5), matBrass);
    lightHousing.position.set(0, L.slabBotY - 0.006 * S, L.frameD * 0.5 + 0.006 * S);
    const lightLens = markNamedPart(makeMesh('block_worklight_lens', makeRoundedBox(lightW, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false));
    lightLens.position.set(0, L.slabBotY - 0.012 * S, L.frameD * 0.5 + 0.008 * S);
    animGroup.add(lightHousing, lightLens);

    // 4. Turned Heavy Butcher-Block Legs + Brass Ferrules + Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.05 * S], [0.036 * S, 0.16 * S],
        [0.042 * S, 0.21 * S], [0.035 * S, 0.24 * S], [0.044 * S, L.legH - 0.16 * S],
        [0.048 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0275 * S, 0], [0.030 * S, 0.065 * S], [0.0285 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`block_leg_${tag}`, legGeo, matFrameWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`block_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(`block_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * L.legInsetX, L.shelfY, -L.legInsetZ], [sx * L.legInsetX, L.shelfY, L.legInsetZ], 0.020 * S, matFrameWood, { parent: animGroup, embed: 0.018 * S });
    }
    for (const sz of [-1, 1]) {
        makeStrutBetween(`block_stretcher_fb_${sz > 0 ? 'f' : 'b'}`, [-L.legInsetX, L.shelfY, sz * L.legInsetZ], [L.legInsetX, L.shelfY, sz * L.legInsetZ], 0.020 * S, matFrameWood, { parent: animGroup, embed: 0.018 * S });
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Slatted Lower Storage Shelf + Supply Crate & Glazed Salt Crock
    const slatCount = 5;
    const slatSpanZ = (L.legInsetZ * 2 - 0.06 * S);
    const slatPitch = slatSpanZ / slatCount;
    const slatD = slatPitch - 0.014 * S;
    const slatGeo = makeRoundedBox(L.legInsetX * 2 - 0.03 * S, L.shelfThick, slatD, 0.005 * S, 1, 2.5);
    for (let si = 0; si < slatCount; si++) {
        const sz = -slatSpanZ * 0.5 + slatPitch * (si + 0.5);
        const slat = makeMesh(`block_shelf_slat_${si}`, slatGeo, matTopWood);
        slat.position.set(0, L.shelfY + 0.008 * S, sz);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const shelfTopY = L.shelfY + 0.008 * S + L.shelfThick * 0.5;
    const crateW = Math.min(0.28 * S, L.frameW * 0.34);
    const crateH = 0.13 * S;
    const crateD = 0.24 * S;
    const crateMesh = markNamedPart(makeMesh(
        'shelf_spice_crate',
        makeRecessedPanel(crateW, crateH, crateD, 0.016 * S, crateH * 0.78, 0.004 * S, { upAxis: '+y' }),
        matFrameWood
    ));
    crateMesh.position.set(-L.frameW * 0.21, shelfTopY + crateH * 0.5 - 0.004 * S, -0.02 * S);
    crateMesh.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(crateMesh);

    const crockGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.068 * S, 0.04 * S], [0.072 * S, 0.11 * S],
        [0.058 * S, 0.155 * S], [0.064 * S, 0.172 * S], [0.052 * S, 0.178 * S], [0, 0.178 * S]
    ], 14);
    const crockMesh = markNamedPart(makeMesh('shelf_salt_crock', crockGeo, matCeramic));
    crockMesh.position.set(L.frameW * 0.22, shelfTopY - 0.004 * S, 0.04 * S);
    const crockLidGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.014 * S], [0.020 * S, 0.022 * S],
        [0.018 * S, 0.036 * S], [0.024 * S, 0.044 * S], [0, 0.048 * S]
    ], 12);
    const crockLid = makeMesh('shelf_salt_crock_lid', crockLidGeo, matTopWood);
    crockLid.position.set(L.frameW * 0.22, shelfTopY + 0.168 * S, 0.04 * S);
    animGroup.add(crockMesh, crockLid);
    crockGeo.dispose();
    crockLidGeo.dispose();

    // 5. Articulated Sliding Front Cutlery Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.frameD * 0.5 - 0.028 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'block_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matTopWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'block_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, smooth)),
        matFrameWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'block_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0.002 * S, 0.028 * S);

    // Interior divider + twine spool inside drawer
    const drawerDivider = makeMesh('drawer_divider', makeRoundedBox(0.012 * S, L.drawerH * 0.62, L.drawerD * 0.86, 0.003 * S, 1, 2.5), matFrameWood);
    drawerDivider.position.set(-L.drawerW * 0.14, -L.drawerH * 0.08, -L.drawerD * 0.5);
    const spoolGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.068 * S], [0, 0.068 * S]], 10);
    const twineSpool = makeMesh('drawer_twine_spool', spoolGeo, matCeramic);
    twineSpool.position.set(-L.drawerW * 0.30, -L.drawerH * 0.36, -L.drawerD * 0.32);
    spoolGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerDivider, twineSpool);

    // 6. Structure Knob: Hero Butcher Cleaver + Side Knife Rack + Towel Rail
    if (hasCleaverAndRack) {
        // Embedded Hero Cleaver (right-rear quadrant, clear of tabletop_center socket)
        const cleaverGroup = new THREE.Group();
        cleaverGroup.name = 'butcher_cleaver_assembly';
        cleaverGroup.position.set(L.blockW * 0.24, L.blockH - 0.024 * S, -L.blockD * 0.12);
        cleaverGroup.rotation.set(0.06, -0.34, 0.18);

        const holePts = [];
        const rHole = 0.011 * S;
        for (let hi = 0; hi < 10; hi++) {
            const a = (hi / 10) * Math.PI * 2;
            holePts.push([0.145 * S + Math.cos(a) * rHole, 0.072 * S + Math.sin(a) * rHole]);
        }
        const bladePts = [
            [0.0, 0.0], [0.185 * S, 0.004 * S], [0.195 * S, 0.020 * S],
            [0.188 * S, 0.098 * S], [0.0, 0.092 * S]
        ];
        const cleaverBlade = markNamedPart(makeMesh(
            'cleaver_blade',
            bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.006 * S, holes: [holePts] })),
            matSteel
        ));
        cleaverBlade.position.set(-0.08 * S, 0, 0);

        const cleaverBolster = makeMesh('cleaver_bolster', makeRoundedBox(0.022 * S, 0.032 * S, 0.022 * S, 0.004 * S, 1, 2.5), matBrass);
        cleaverBolster.position.set(-0.088 * S, 0.072 * S, 0);

        const cleaverHandle = markNamedPart(makeMesh(
            'cleaver_handle',
            bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.030 * S, 0.024 * S, 0.008 * S, 2, smooth)),
            matFrameWood
        ));
        cleaverHandle.position.set(-0.158 * S, 0.074 * S, 0);

        const rivetGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0], [0.0045 * S, 0.028 * S], [0, 0.028 * S]], 8);
        for (let ri = 0; ri < 3; ri++) {
            const rv = makeMesh(`cleaver_rivet_${ri}`, rivetGeo, matBrass);
            rv.rotation.x = Math.PI * 0.5;
            rv.position.set(-0.120 * S - ri * 0.038 * S, 0.074 * S, -0.014 * S);
            cleaverGroup.add(rv);
        }
        rivetGeo.dispose();

        cleaverGroup.add(cleaverBlade, cleaverBolster, cleaverHandle);
        animGroup.add(cleaverGroup);

        // Right-Side (-X) Slotted Knife Rack & Tucked Chef Knives
        const rackX = -L.blockW * 0.5 - 0.022 * S;
        const rackY = L.blockH - L.topThick * 0.5;
        const knifeRack = markNamedPart(makeMesh(
            'side_knife_rack',
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.topThick * 0.72, L.blockD * 0.64, 0.008 * S, 2, smooth)),
            matFrameWood
        ));
        knifeRack.position.set(rackX, rackY, 0);
        const rackBand = makeMesh('side_knife_rack_band', makeRoundedBox(0.048 * S, 0.022 * S, L.blockD * 0.66, 0.004 * S, 1, 2.5), matIron);
        rackBand.position.set(rackX, rackY, 0);
        animGroup.add(knifeRack, rackBand);

        for (let ki = 0; ki < 2; ki++) {
            const kz = (-0.11 + ki * 0.14) * S;
            const kHandle = makeMesh(`rack_knife_handle_${ki}`, makeRoundedBox(0.020 * S, 0.105 * S, 0.026 * S, 0.006 * S, 1, 2.5), matIron);
            kHandle.position.set(rackX - 0.004 * S, L.blockH + 0.026 * S, kz);
            const kCap = makeMesh(`rack_knife_bolster_${ki}`, makeRoundedBox(0.022 * S, 0.016 * S, 0.028 * S, 0.003 * S, 1, 2.5), matBrass);
            kCap.position.set(rackX - 0.004 * S, L.blockH - 0.022 * S, kz);
            animGroup.add(kHandle, kCap);
        }

        // Steel honing rod tucked in rear slot of knife rack
        const honingRod = makeMesh('rack_honing_steel', makeRoundedBox(0.014 * S, 0.12 * S, 0.014 * S, 0.005 * S, 1, 2.5), matSteel);
        honingRod.position.set(rackX - 0.004 * S, L.blockH + 0.032 * S, 0.15 * S);
        animGroup.add(honingRod);

        // Left-Side (+X) Towel Rail + Draped Butcher's Linen Cloth
        const towelX = L.blockW * 0.5 + 0.042 * S;
        const towelY = L.blockH - L.topThick * 0.52;
        const towelHalfZ = L.blockD * 0.34;
        makeStrutBetween('side_towel_rail', [towelX, towelY, -towelHalfZ], [towelX, towelY, towelHalfZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.006 * S });
        for (const sz of [-1, 1]) {
            makeStrutBetween(`side_towel_bracket_${sz > 0 ? 'f' : 'b'}`, [towelX, towelY, sz * towelHalfZ], [L.blockW * 0.5 - 0.012 * S, towelY, sz * towelHalfZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }
        const towelMesh = markNamedPart(makeMesh(
            'side_butcher_towel',
            makeRoundedBox(0.030 * S, 0.24 * S, L.blockD * 0.36, 0.011 * S, 2, 2.2),
            matCloth
        ));
        towelMesh.position.set(towelX + 0.002 * S, towelY - 0.105 * S, 0.03 * S);
        towelMesh.rotation.z = -0.04;
        animGroup.add(towelMesh);
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [-L.blockW * 0.08, L.blockH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0.04 * S, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shelf_slot_1', animGroup, [0, shelfTopY, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_butcher_block_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}