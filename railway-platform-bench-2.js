// Asset: railway_platform_bench | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heritage-modern cast-iron & timber railway platform bench with contoured slats, brass carriage bolts, optional platform signboard, and asymmetric station lantern post.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'railway_platform_bench',
    name: 'Railway Platform Bench',
    pack: 'railway_metro_pack',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'station_signage', 'platform_lighting', 'surface_placement'],
    sceneTags: ['bench', 'railway', 'station', 'platform', 'furniture', 'cast_iron', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'metro_slate', 'victorian_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.35, max: 2.25, step: 0.15 },
        hasPlatformSign: { type: 'boolean', group: 'structure', default: true },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Platform Bench',
            values: { colorway: 'heritage_oak', accentColor: '', widthSpan: 1.80, hasPlatformSign: true, hasLanternPost: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Metro Bench',
            values: { colorway: 'metro_slate', accentColor: '', widthSpan: 1.35, hasPlatformSign: false, hasLanternPost: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Victorian Station',
            values: { colorway: 'victorian_green', accentColor: '', widthSpan: 2.25, hasPlatformSign: true, hasLanternPost: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Express Platform',
            values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', widthSpan: 1.95, hasPlatformSign: true, hasLanternPost: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Commuter Sign Bench',
            values: { colorway: 'metro_slate', accentColor: '#00E5FF', widthSpan: 1.65, hasPlatformSign: true, hasLanternPost: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['station_departure_board', 'vintage_platform_clock', 'railway_ticket_kiosk', 'station_trash_receptacle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'metro_slate', 'victorian_green'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 2.25, 1.80);
    const hasPlatformSign = options.hasPlatformSign !== undefined ? Boolean(options.hasPlatformSign) : true;
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPlatformSign, hasLanternPost, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#323842', brass: '#D4A24C', enamel: '#1F3A5F', glow: '#FF9E2C' },
        metro_slate: { wood: '#7C746B', woodDark: '#544E47', iron: '#3D4552', brass: '#B8C4D0', enamel: '#2A3342', glow: '#00E5FF' },
        victorian_green: { wood: '#7E502B', woodDark: '#563319', iron: '#234234', brass: '#D4A24C', enamel: '#1A3629', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterLeg = widthSpan >= 1.85;
    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        benchD: 0.62 * S,
        seatY: 0.45 * S,
        backTopY: 0.90 * S,
        armH: 0.64 * S,
        legInset: 0.16 * S,
        legSpanX: (widthSpan * 0.5 - 0.16) * S,
        frontLegZ: 0.21 * S,
        rearLegZ: -0.22 * S,
        slatThick: 0.028 * S,
        slatW: 0.068 * S,
        signY: 1.16 * S,
        signW: Math.min(widthSpan * 0.62, 1.18) * S,
        signH: 0.24 * S,
        signZ: -0.295 * S,
        lanternPostH: 1.66 * S,
        rBolt: 0.010 * S,
        rGlobe: 0.088 * S,
        rCore: 0.036 * S,
        hasCenterLeg: hasCenterLeg ? 1 : 0,
        hasPlatformSign: hasPlatformSign ? 1 : 0,
        hasLanternPost: hasLanternPost ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bench_wood_trim', 'wood_natural', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEnamel = makeMat('mat_bench_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.34, metalness: 0.14
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#D4EEFA', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignFront = makeCanvasDecal('mat_platform_sign_front', (ctx, w, h) => {
        ctx.fillStyle = pal.enamel;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(22, 22, 110, h - 44);
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', 77, h * 0.52, 96);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PLATFORM 04', 152, h * 0.38, w - 178);
        ctx.fillStyle = '#D4E4F7';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('CENTRAL EXPRESS · NORTHBOUND', 152, h * 0.68, w - 178);
    }, { width: 512, height: 160, roughness: 0.30, metalness: 0.12, transparent: false });

    const matSignBack = makeCanvasDecal('mat_platform_sign_back', (ctx, w, h) => {
        ctx.fillStyle = pal.enamel;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO RAILWAY AUTHORITY', w * 0.5, h * 0.40, w - 56);
        ctx.fillStyle = pal.brass;
        ctx.font = '600 20px sans-serif';
        ctx.fillText('STATION SECTOR B · EST. 1894', w * 0.5, h * 0.68, w - 56);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_trim) matByName.mat_bench_wood_trim.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_enamel) matByName.mat_bench_enamel.color.set(p.enamel);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.22);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    const trestleXs = hasCenterLeg ? [-L.legSpanX, 0, L.legSpanX] : [-L.legSpanX, L.legSpanX];
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.12 * S, 0.008 * S, 2, smooth));
    const anchorBoltGeo = makeLatheProfile([[0, 0], [L.rBolt * 1.35, 0], [L.rBolt * 1.25, 0.014 * S], [0, 0.016 * S]], 6);
    const rosetteGeo = makeLatheProfile([[0, -0.016 * S], [0.044 * S, -0.016 * S], [0.048 * S, 0], [0.044 * S, 0.016 * S], [0, 0.016 * S]], 10);
    const carriageBoltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt * 0.92, 0.006 * S], [0, 0.009 * S]], 6);

    for (let ti = 0; ti < trestleXs.length; ti++) {
        const tx = trestleXs[ti];
        const tag = tx < -0.01 ? 'r' : (tx > 0.01 ? 'l' : 'c');
        const isOuter = Math.abs(tx) > 0.01;

        const footF = markNamedPart(makeMesh(`bench_foot_f_${tag}`, footPadGeo, matIron));
        footF.position.set(tx, 0.013 * S, L.frontLegZ);
        const footB = markNamedPart(makeMesh(`bench_foot_b_${tag}`, footPadGeo, matIron));
        footB.position.set(tx, 0.013 * S, L.rearLegZ);
        animGroup.add(footF, footB);

        for (const fz of [L.frontLegZ, L.rearLegZ]) {
            const bTag = fz > 0 ? 'f' : 'b';
            for (const bx of [-0.032 * S, 0.032 * S]) {
                const ab = makeMesh(`bench_anchor_${tag}_${bTag}_${bx > 0 ? 'a' : 'b'}`, anchorBoltGeo, matBrass);
                ab.position.set(tx + bx, 0.024 * S, fz);
                animGroup.add(ab);
            }
        }

        makeStrutBetween(`bench_leg_f_${tag}`, [tx, 0.018 * S, L.frontLegZ], [tx, L.seatY - 0.015 * S, L.frontLegZ - 0.02 * S], [0.026 * S, 0.022 * S], matIron, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`bench_leg_b_${tag}`, [tx, 0.018 * S, L.rearLegZ], [tx, L.seatY - 0.015 * S, L.rearLegZ + 0.02 * S], [0.026 * S, 0.022 * S], matIron, { parent: animGroup, embed: 0.012 * S });

        const cradleGeo = makeTaperedTube([
            [tx, L.seatY - 0.026 * S, L.frontLegZ + 0.02 * S],
            [tx, L.seatY - 0.040 * S, 0.03 * S],
            [tx, L.seatY - 0.026 * S, L.rearLegZ + 0.03 * S],
            [tx, L.seatY + 0.16 * S, L.rearLegZ - 0.01 * S],
            [tx, L.backTopY - 0.02 * S, L.rearLegZ - 0.068 * S]
        ], [0.020 * S, 0.024 * S, 0.026 * S, 0.022 * S, 0.018 * S], 14, 8, { profile: 'rect', aspect: 1.15, normalHint: [1, 0, 0] });
        const cradle = markNamedPart(makeMesh(`bench_frame_cradle_${tag}`, cradleGeo, matIron));
        animGroup.add(cradle);

        const archGeo = makeTaperedTube([
            [tx, 0.16 * S, L.frontLegZ - 0.008 * S],
            [tx, 0.28 * S, 0.09 * S],
            [tx, 0.31 * S, 0.0],
            [tx, 0.28 * S, -0.09 * S],
            [tx, 0.16 * S, L.rearLegZ + 0.008 * S]
        ], 0.015 * S, 12, 8);
        const archMesh = makeMesh(`bench_side_arch_${tag}`, archGeo, matIron);
        animGroup.add(archMesh);

        makeStrutBetween(`bench_side_tie_${tag}`, [tx, 0.14 * S, L.frontLegZ - 0.005 * S], [tx, 0.14 * S, L.rearLegZ + 0.005 * S], 0.013 * S, matIron, { parent: animGroup, embed: 0.014 * S });

        if (isOuter) {
            const rosette = makeMesh(`bench_rosette_${tag}`, rosetteGeo, matBrass);
            rosette.rotation.z = Math.PI * 0.5;
            rosette.position.set(tx, 0.22 * S, 0);
            animGroup.add(rosette);

            const armGeo = makeTaperedTube([
                [tx, L.armH - 0.015 * S, L.rearLegZ - 0.02 * S],
                [tx, L.armH, -0.04 * S],
                [tx, L.armH - 0.004 * S, 0.15 * S],
                [tx, L.armH - 0.075 * S, L.frontLegZ - 0.01 * S],
                [tx, L.seatY - 0.018 * S, L.frontLegZ - 0.018 * S]
            ], [0.017 * S, 0.019 * S, 0.019 * S, 0.017 * S, 0.018 * S], 14, 8, { profile: 'rect', aspect: 1.1, normalHint: [1, 0, 0] });
            const armRail = markNamedPart(makeMesh(`bench_armrest_frame_${tag}`, armGeo, matIron));
            const armPad = makeMesh(`bench_armrest_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.34 * S, 0.009 * S, 2, smooth)), matWoodDark);
            armPad.position.set(tx, L.armH + 0.016 * S, -0.015 * S);
            animGroup.add(armRail, armPad);
        } else {
            const divGeo = makeTaperedTube([
                [tx, L.seatY + 0.01 * S, L.rearLegZ + 0.02 * S],
                [tx, L.armH - 0.04 * S, -0.06 * S],
                [tx, L.armH - 0.04 * S, 0.11 * S],
                [tx, L.seatY - 0.01 * S, 0.17 * S]
            ], 0.014 * S, 12, 8);
            const divider = markNamedPart(makeMesh('bench_center_divider', divGeo, matIron));
            animGroup.add(divider);
        }
    }

    const beamF = markNamedPart(makeMesh('bench_stringer_front', makeRoundedBox(L.legSpanX * 2 + 0.04 * S, 0.034 * S, 0.036 * S, 0.006 * S, 1, 2.5), matIron));
    beamF.position.set(0, L.seatY - 0.052 * S, 0.13 * S);
    const beamB = markNamedPart(makeMesh('bench_stringer_rear', makeRoundedBox(L.legSpanX * 2 + 0.04 * S, 0.034 * S, 0.036 * S, 0.006 * S, 1, 2.5), matIron));
    beamB.position.set(0, L.seatY - 0.052 * S, -0.14 * S);
    animGroup.add(beamF, beamB);

    makeStrutBetween('bench_rear_stretcher', [-L.legSpanX, 0.15 * S, L.rearLegZ], [L.legSpanX, 0.15 * S, L.rearLegZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('bench_rear_xbrace_a', [-L.legSpanX, 0.16 * S, L.rearLegZ + 0.008 * S], [L.legSpanX, L.seatY - 0.045 * S, L.rearLegZ + 0.008 * S], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('bench_rear_xbrace_b', [L.legSpanX, 0.16 * S, L.rearLegZ - 0.008 * S], [-L.legSpanX, L.seatY - 0.045 * S, L.rearLegZ - 0.008 * S], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });

    const seatProfile = [
        { z: 0.215 * S, y: L.seatY - 0.012 * S, rx: 0.12 },
        { z: 0.130 * S, y: L.seatY - 0.003 * S, rx: 0.03 },
        { z: 0.042 * S, y: L.seatY - 0.008 * S, rx: -0.02 },
        { z: -0.046 * S, y: L.seatY - 0.013 * S, rx: -0.05 },
        { z: -0.134 * S, y: L.seatY - 0.009 * S, rx: -0.09 }
    ];
    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatW, 0.009 * S, 2, smooth));
    for (let i = 0; i < seatProfile.length; i++) {
        const sp = seatProfile[i];
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${i + 1}`, seatSlatGeo, matWood));
        const microTilt = (rand() - 0.5) * 0.012;
        slat.position.set(0, sp.y, sp.z);
        slat.rotation.set(sp.rx + microTilt, 0, (rand() - 0.5) * 0.004);
        animGroup.add(slat);

        for (let ti = 0; ti < trestleXs.length; ti++) {
            const bolt = makeMesh(`bench_seat_bolt_${i + 1}_${ti + 1}`, carriageBoltGeo, matBrass);
            bolt.position.set(trestleXs[ti], sp.y + L.slatThick * 0.5, sp.z);
            bolt.rotation.x = sp.rx;
            animGroup.add(bolt);
        }
    }

    const backProfile = [
        { y: 0.565 * S, z: -0.205 * S, rx: -0.17 },
        { y: 0.655 * S, z: -0.223 * S, rx: -0.18 },
        { y: 0.745 * S, z: -0.241 * S, rx: -0.19 },
        { y: 0.835 * S, z: -0.260 * S, rx: -0.20 }
    ];
    const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatW, L.slatThick, 0.009 * S, 2, smooth));
    for (let i = 0; i < backProfile.length; i++) {
        const bp = backProfile[i];
        const slat = markNamedPart(makeMesh(`bench_back_slat_${i + 1}`, backSlatGeo, i === 3 ? matWoodDark : matWood));
        slat.position.set(0, bp.y, bp.z);
        slat.rotation.set(bp.rx + (rand() - 0.5) * 0.010, 0, (rand() - 0.5) * 0.004);
        animGroup.add(slat);

        for (let ti = 0; ti < trestleXs.length; ti++) {
            const bolt = makeMesh(`bench_back_bolt_${i + 1}_${ti + 1}`, carriageBoltGeo, matBrass);
            bolt.position.set(trestleXs[ti], bp.y, bp.z + L.slatThick * 0.5);
            bolt.rotation.x = Math.PI * 0.5 + bp.rx;
            animGroup.add(bolt);
        }
    }

    if (hasPlatformSign) {
        const postX = L.signW * 0.36;
        for (const sgn of [-1, 1]) {
            const sTag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`sign_stanchion_${sTag}`, [sgn * postX, L.backTopY - 0.14 * S, L.rearLegZ - 0.05 * S], [sgn * postX, L.signY - L.signH * 0.44, L.signZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.018 * S });
            const collar = makeMesh(`sign_collar_${sTag}`, makeLatheProfile([[0, 0], [0.025 * S, 0], [0.025 * S, 0.032 * S], [0, 0.032 * S]], 10), matBrass);
            collar.position.set(sgn * postX, L.signY - L.signH * 0.5 - 0.024 * S, L.signZ);
            animGroup.add(collar);
        }

        const signFrame = markNamedPart(makeMesh('platform_sign_frame', makeRecessedPanel(L.signW, L.signH, 0.042 * S, 0.022 * S, 0.010 * S, 0.006 * S), matIron));
        signFrame.position.set(0, L.signY, L.signZ);
        const signCrown = makeMesh('platform_sign_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.032 * S, 0.024 * S, 0.058 * S, 0.008 * S, 2, smooth)), matBrass);
        signCrown.position.set(0, L.signY + L.signH * 0.5 + 0.012 * S, L.signZ);
        const signBaseTrim = makeMesh('platform_sign_base_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.022 * S, 0.020 * S, 0.052 * S, 0.007 * S, 2, smooth)), matIron);
        signBaseTrim.position.set(0, L.signY - L.signH * 0.5 - 0.010 * S, L.signZ);

        const plaqueW = L.signW - 0.052 * S;
        const plaqueH = L.signH - 0.052 * S;
        const plaqueFront = makeMesh('platform_sign_plate_f', makeRoundedBox(plaqueW, plaqueH, 0.008 * S, 0.003 * S, 1, 2.5), matEnamel);
        plaqueFront.position.set(0, L.signY, L.signZ + 0.013 * S);
        const plaqueBack = makeMesh('platform_sign_plate_b', makeRoundedBox(plaqueW, plaqueH, 0.008 * S, 0.003 * S, 1, 2.5), matEnamel);
        plaqueBack.position.set(0, L.signY, L.signZ - 0.025 * S);
        animGroup.add(signFrame, signCrown, signBaseTrim, plaqueFront, plaqueBack);

        mountSurfaceDecal('platform_sign_decal_f', plaqueFront, matSignFront, [plaqueW * 0.96, plaqueH * 0.94], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('platform_sign_decal_b', plaqueBack, matSignBack, [plaqueW * 0.96, plaqueH * 0.94], { face: '-z', surfaceOffset: 0.0045 });
    }

    if (hasLanternPost) {
        const px = L.legSpanX;
        const pz = L.rearLegZ - 0.015 * S;
        const postGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.042 * S, 0.05 * S], [0.032 * S, 0.14 * S],
            [0.026 * S, 0.55 * S], [0.032 * S, 0.58 * S], [0.024 * S, 0.61 * S],
            [0.020 * S, L.lanternPostH - 0.05 * S], [0.028 * S, L.lanternPostH - 0.02 * S],
            [0.018 * S, L.lanternPostH], [0, L.lanternPostH]
        ], 12);
        const lanternPost = markNamedPart(makeMesh('station_lantern_post', postGeo, matIron));
        lanternPost.position.set(px, 0, pz);
        animGroup.add(lanternPost);
        postGeo.dispose();

        const bracketGeo = makeTaperedTube([
            [px, L.lanternPostH - 0.04 * S, pz],
            [px, L.lanternPostH + 0.10 * S, pz + 0.07 * S],
            [px, L.lanternPostH + 0.12 * S, pz + 0.19 * S],
            [px, L.lanternPostH + 0.05 * S, pz + 0.24 * S]
        ], [0.017 * S, 0.015 * S, 0.014 * S, 0.013 * S], 12, 8);
        const lanternBracket = markNamedPart(makeMesh('station_lantern_bracket', bracketGeo, matIron));
        animGroup.add(lanternBracket);

        const lx = px;
        const lz = pz + 0.24 * S;
        const ly = L.lanternPostH - 0.08 * S;

        const capGeo = makeLatheProfile([
            [0, 0.11 * S], [0.018 * S, 0.11 * S], [0.026 * S, 0.075 * S],
            [0.105 * S, 0.015 * S], [0.118 * S, 0], [0.095 * S, -0.012 * S], [0, -0.012 * S]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('station_lantern_cap', capGeo, matIron));
        lanternCap.position.set(lx, ly + L.rGlobe * 0.95, lz);
        const lanternFinial = makeMesh('station_lantern_finial', makeLatheProfile([[0, 0], [0.020 * S, 0], [0.014 * S, 0.036 * S], [0, 0.055 * S]], 8), matBrass);
        lanternFinial.position.set(lx, ly + L.rGlobe * 0.95 + 0.105 * S, lz);
        const lanternBaseCup = makeMesh('station_lantern_base', makeLatheProfile([[0, -0.028 * S], [0.030 * S, -0.018 * S], [0.068 * S, 0.012 * S], [0, 0.012 * S]], 10), matBrass);
        lanternBaseCup.position.set(lx, ly - L.rGlobe * 0.95, lz);

        const globeGeo = makeLatheProfile([
            [0, -L.rGlobe], [L.rGlobe * 0.62, -L.rGlobe * 0.85], [L.rGlobe * 0.98, -L.rGlobe * 0.20],
            [L.rGlobe, L.rGlobe * 0.25], [L.rGlobe * 0.78, L.rGlobe * 0.85], [0, L.rGlobe]
        ], 12);
        const lanternGlobe = markNamedPart(makeMesh('station_lantern_globe', globeGeo, matGlass, false));
        lanternGlobe.position.set(lx, ly, lz);

        const coreGeo = makeLatheProfile([
            [0, -L.rCore * 1.2], [L.rCore * 0.72, -L.rCore * 0.5], [L.rCore, 0.005 * S],
            [L.rCore * 0.65, L.rCore * 0.95], [0, L.rCore * 1.25]
        ], 10);
        const lanternCore = markNamedPart(makeMesh('station_lantern_core', coreGeo, matGlow, false));
        lanternCore.position.set(lx, ly, lz);
        animGroup.add(lanternCap, lanternFinial, lanternBaseCup, lanternGlobe, lanternCore);

        for (let ri = 0; ri < 4; ri++) {
            const ang = ri * Math.PI * 0.5 + Math.PI * 0.25;
            const rx = Math.cos(ang) * (L.rGlobe + 0.008 * S);
            const rz = Math.sin(ang) * (L.rGlobe + 0.008 * S);
            makeStrutBetween(`station_lantern_rib_${ri + 1}`, [lx + rx * 0.68, ly - L.rGlobe * 0.90, lz + rz * 0.68], [lx + rx * 0.95, ly + L.rGlobe * 0.92, lz + rz * 0.95], 0.006 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
        }
        capGeo.dispose();
        globeGeo.dispose();
        coreGeo.dispose();
    }

    footPadGeo.dispose();
    anchorBoltGeo.dispose();
    rosetteGeo.dispose();
    carriageBoltGeo.dispose();
    seatSlatGeo.dispose();
    backSlatGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.28, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.28, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cup_slot', animGroup, [-L.legSpanX, L.armH + 0.028 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bench_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatY * 0.5, 0.0],
        halfExtents: [L.benchW * 0.5, L.seatY * 0.5, L.benchD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bench_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seatY + (hasPlatformSign ? L.signY + L.signH * 0.5 : L.backTopY)) * 0.5, L.rearLegZ - 0.04 * S],
        halfExtents: [L.benchW * 0.5, ((hasPlatformSign ? L.signY + L.signH * 0.5 : L.backTopY) - L.seatY) * 0.5, 0.07 * S],
        layer: 'prop'
    });
    if (hasLanternPost) {
        addCollider({
            name: 'col_lantern_post',
            type: 'capsule',
            parentNode: animGroup,
            center: [L.legSpanX, L.lanternPostH * 0.5, L.rearLegZ],
            radius: 0.11 * S,
            height: L.lanternPostH,
            axis: 'y',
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