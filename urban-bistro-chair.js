// Asset: urban_bistro_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama
// Sculpted bentwood & tubular-steel Parisian urban bistro chair with optional cushion & armrests

export const meta = {
    id: 'urban_bistro_chair',
    name: 'Urban Bistro Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'cafe_furniture', 'surface_placement'],
    sceneTags: ['chair', 'bistro', 'cafe', 'urban', 'seating', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_espresso', options: ['paris_espresso', 'terracotta_cafe', 'mint_terrace'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Paris Espresso Bistro', values: { colorway: 'paris_espresso', accentColor: '', seatWidth: 0.46, hasCushion: true, hasArmrests: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Terrace Chair', values: { colorway: 'mint_terrace', accentColor: '', seatWidth: 0.40, hasCushion: false, hasArmrests: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Armchair Lounge Edition', values: { colorway: 'terracotta_cafe', accentColor: '', seatWidth: 0.54, hasCushion: true, hasArmrests: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Evening Patio Glow', values: { colorway: 'paris_espresso', accentColor: '#FF9E2C', seatWidth: 0.48, hasCushion: true, hasArmrests: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raw Wood Cafe Armchair', values: { colorway: 'terracotta_cafe', accentColor: '#D4A24C', seatWidth: 0.50, hasCushion: false, hasArmrests: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_bistro_table', 'sidewalk_menu_easel', 'cafe_espresso_cart', 'patio_string_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_espresso', 'terracotta_cafe', 'mint_terrace'], 'paris_espresso');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.54, 0.46);
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasCushion, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        paris_espresso: { frame: '#2E343D', wood: '#8B5A32', cushion: '#C93B4B', piping: '#FFF6E5', brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C' },
        terracotta_cafe: { frame: '#3C3532', wood: '#B07645', cushion: '#C85A38', piping: '#F6E7D2', brass: '#D8AB56', rubber: '#292726', glow: '#FFB347' },
        mint_terrace: { frame: '#3B6E68', wood: '#C89E6C', cushion: '#E9DFCE', piping: '#3B6E68', brass: '#D4A24C', rubber: '#2A3332', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_espresso;
    const glowHex = resolveHex(accentColor, pal.glow);

    const legAng = 42 * (Math.PI / 180);
    const seatW = seatWidth * S;
    const seatD = 0.45 * S;
    const apronRx = seatW * 0.45;
    const apronRz = seatD * 0.45;
    const legTopX = apronRx * Math.cos(legAng);
    const legTopZ = apronRz * Math.sin(legAng);
    const legBotX = legTopX * 1.16;
    const legBotZ = legTopZ * 1.16;
    const apronY = 0.408 * S;
    const ringY = 0.155 * S;
    const ringFrac = (ringY - 0.014 * S) / (apronY - 0.014 * S);
    const ringLegX = legBotX + (legTopX - legBotX) * ringFrac;
    const ringLegZ = legBotZ + (legTopZ - legBotZ) * ringFrac;

    const L = strictLayout({
        S,
        seatW,
        seatD,
        seatH: 0.450 * S,
        backH: 0.845 * S,
        apronY,
        ringY,
        apronRx,
        apronRz,
        rimRx: seatW * 0.485,
        rimRz: seatD * 0.485,
        legTopX,
        legTopZ,
        legBotX,
        legBotZ,
        ringRx: ringLegX / Math.cos(legAng),
        ringRz: ringLegZ / Math.sin(legAng),
        ringLegX,
        ringLegZ,
        backRakeZ: -0.088 * S,
        cushionH: 0.044 * S,
        armH: 0.655 * S,
        rLegTop: 0.0165 * S,
        rLegBot: 0.0125 * S,
        rApron: 0.0155 * S,
        rRing: 0.0115 * S,
        rBackPost: 0.0145 * S,
        rMedallion: 0.044 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matFrame = makeMat('mat_bistro_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.84,
        aoMode: 'warm', microKind: 'metal', weathering: 'subtle'
    });
    const matWood = makeMat('mat_bistro_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        aoMode: 'warm', microKind: 'wood', weathering: 'subtle'
    });
    const matCushion = makeMat('mat_bistro_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.0,
        aoMode: 'warm', microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_bistro_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.78, metalness: 0.0,
        aoMode: 'warm', microKind: 'cloth'
    });
    const matBrass = makeMat('mat_bistro_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'warm', microKind: 'metal'
    });
    const matRubber = makeMat('mat_bistro_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bistro_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_bistro_badge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6BC6A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F6E2B3';
        ctx.font = `bold ${Math.round(w * 0.21)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BISTRO', cx, cy - h * 0.12, w * 0.72);
        ctx.font = `bold ${Math.round(w * 0.24)}px Georgia, serif`;
        ctx.fillText('04', cx, cy + h * 0.18, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_espresso;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bistro_frame) matByName.mat_bistro_frame.color.set(p.frame);
        if (matByName.mat_bistro_wood) matByName.mat_bistro_wood.color.set(p.wood);
        if (matByName.mat_bistro_cushion) matByName.mat_bistro_cushion.color.set(p.cushion);
        if (matByName.mat_bistro_piping) matByName.mat_bistro_piping.color.set(p.piping);
        if (matByName.mat_bistro_brass) matByName.mat_bistro_brass.color.set(p.brass);
        if (matByName.mat_bistro_rubber) matByName.mat_bistro_rubber.color.set(p.rubber);
        if (matByName.mat_bistro_glow) {
            matByName.mat_bistro_glow.color.set(g);
            setDayEmissive(matByName.mat_bistro_glow, g, 0.18);
            setNightEmissive(matByName.mat_bistro_glow, g, 1.55);
        }
    });

    // 1. Legs, brass ferrules, and rubber floor glides
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.12, 0], [L.rLegBot * 1.24, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.28, 0], [L.rLegBot * 1.22, 0.012 * S], [L.rLegBot * 1.05, 0.015 * S], [0, 0.015 * S]
    ], 10);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.004 * S], [0.0055 * S, 0.0075 * S], [0, 0.0085 * S]
    ], 8);

    const legSigns = [
        [1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'bl'], [-1, -1, 'br']
    ];
    for (const [sx, sz, tag] of legSigns) {
        const bx = sx * L.legBotX;
        const bz = sz * L.legBotZ;
        const tx = sx * L.legTopX;
        const tz = sz * L.legTopZ;
        const mx = (bx + tx) * 0.5 + sx * 0.005 * S;
        const mz = (bz + tz) * 0.5 + sz * 0.005 * S;
        const legGeo = makeTaperedTube(
            [[bx, 0.014 * S, bz], [mx, L.apronY * 0.5, mz], [tx, L.apronY + 0.022 * S, tz]],
            [L.rLegBot, (L.rLegBot + L.rLegTop) * 0.52, L.rLegTop],
            12, 10
        );
        const legMesh = markNamedPart(makeMesh(`bistro_leg_${tag}`, legGeo, matFrame));
        const ferrule = makeMesh(`bistro_ferrule_${tag}`, ferruleGeo, matBrass);
        ferrule.position.set(bx, 0.010 * S, bz);
        const glide = makeMesh(`bistro_glide_${tag}`, glideGeo, matRubber);
        glide.position.set(bx, 0, bz);
        animGroup.add(legMesh, ferrule, glide);
    }

    // 2. Closed oval under-seat apron ring & lower stretcher ring
    const ringSegs = 24;
    const apronPts = [];
    const lowerRingPts = [];
    const rimPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        apronPts.push([L.apronRx * Math.cos(a), L.apronY, L.apronRz * Math.sin(a)]);
        lowerRingPts.push([L.ringRx * Math.cos(a), L.ringY, L.ringRz * Math.sin(a)]);
        rimPts.push([L.rimRx * Math.cos(a), L.seatH - 0.014 * S, L.rimRz * Math.sin(a)]);
    }
    const apronMesh = markNamedPart(makeMesh('bistro_seat_apron', makeTaperedTube(apronPts, L.rApron, 28, 10, { closed: true }), matFrame));
    const lowerRingMesh = markNamedPart(makeMesh('bistro_lower_ring', makeTaperedTube(lowerRingPts, L.rRing, 24, 8, { closed: true }), matFrame));
    const seatRimMesh = markNamedPart(makeMesh('bistro_seat_rim', makeTaperedTube(rimPts, 0.0165 * S, 28, 10, { closed: true }), matWood));
    animGroup.add(apronMesh, lowerRingMesh, seatRimMesh);

    // Stretcher bolts & under-seat gussets
    for (const [sx, sz, tag] of legSigns) {
        const rx = sx * L.ringLegX;
        const rz = sz * L.ringLegZ;
        const bolt = makeMesh(`bistro_ring_bolt_${tag}`, boltGeo, matBrass);
        bolt.position.set(rx + sx * 0.010 * S, L.ringY, rz + sz * 0.010 * S);
        bolt.rotation.set(0, Math.atan2(sx, sz), Math.PI * 0.5);
        animGroup.add(bolt);

        makeStrutBetween(
            `bistro_gusset_${tag}`,
            [sx * L.legTopX * 0.96, L.apronY - 0.048 * S, sz * L.legTopZ * 0.96],
            [sx * L.legTopX * 0.68, L.apronY + 0.012 * S, sz * L.legTopZ * 0.68],
            0.0085 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
        );
    }

    // Two longitudinal under-seat support rails
    for (const sx of [-1, 1]) {
        const rx = sx * L.seatW * 0.22;
        const zSpan = L.apronRz * Math.sqrt(Math.max(0.2, 1 - (rx / L.apronRx) ** 2));
        makeStrutBetween(
            `bistro_seat_bearer_${sx > 0 ? 'l' : 'r'}`,
            [rx, L.apronY + 0.008 * S, -zSpan],
            [rx, L.apronY + 0.008 * S, zSpan],
            0.010 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
        );
    }

    // 3. Contoured wooden seat slats (5 slats fitted strictly inside oval rim)
    const slatZFracs = [-0.66, -0.33, 0.0, 0.33, 0.66];
    for (let i = 0; i < slatZFracs.length; i++) {
        const szPos = slatZFracs[i] * L.rimRz;
        const chordHalfW = L.rimRx * Math.sqrt(Math.max(0.18, 1 - (szPos / L.rimRz) ** 2));
        const saddleDip = 0.0055 * S * (1 - slatZFracs[i] * slatZFracs[i]);
        const slatW = chordHalfW * 2 - 0.004 * S;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, 0.015 * S, 0.056 * S, 0.005 * S, 2, L.smoothness));
        const slat = markNamedPart(makeMesh(`bistro_seat_slat_${i}`, slatGeo, matWood));
        slat.position.set(0, L.seatH - 0.010 * S - saddleDip, szPos);
        animGroup.add(slat);
    }

    // 4. Continuous curved Parisian bentwood backrest arch + lumbar rails + X-brace
    const backBaseZ = -L.legTopZ;
    const backTopZ = backBaseZ + L.backRakeZ;
    const archPts = [
        [L.legTopX, L.apronY - 0.012 * S, backBaseZ],
        [L.legTopX * 1.02, L.seatH + 0.14 * S, backBaseZ + L.backRakeZ * 0.42],
        [L.seatW * 0.42, L.backH - 0.09 * S, backTopZ + 0.008 * S],
        [L.seatW * 0.24, L.backH - 0.012 * S, backTopZ - 0.016 * S],
        [0, L.backH, backTopZ - 0.022 * S],
        [-L.seatW * 0.24, L.backH - 0.012 * S, backTopZ - 0.016 * S],
        [-L.seatW * 0.42, L.backH - 0.09 * S, backTopZ + 0.008 * S],
        [-L.legTopX * 1.02, L.seatH + 0.14 * S, backBaseZ + L.backRakeZ * 0.42],
        [-L.legTopX, L.apronY - 0.012 * S, backBaseZ]
    ];
    const backArch = markNamedPart(makeMesh('bistro_back_arch', makeTaperedTube(archPts, L.rBackPost, 32, 10), matFrame));
    animGroup.add(backArch);

    // Sculpted wooden upper crest & lower lumbar curved slats
    const crestY = L.backH - 0.095 * S;
    const crestZ = backTopZ + 0.004 * S;
    const crestPts = [
        [L.seatW * 0.415, crestY, crestZ + 0.010 * S],
        [L.seatW * 0.21, crestY + 0.010 * S, crestZ - 0.016 * S],
        [0, crestY + 0.014 * S, crestZ - 0.025 * S],
        [-L.seatW * 0.21, crestY + 0.010 * S, crestZ - 0.016 * S],
        [-L.seatW * 0.415, crestY, crestZ + 0.010 * S]
    ];
    const crestSlat = markNamedPart(makeMesh('bistro_back_crest', makeTaperedTube(crestPts, 0.016 * S, 16, 8, { profile: 'ribbon', aspect: 2.35, normalHint: [0, 1, 0] }), matWood));
    animGroup.add(crestSlat);

    const lumbarY = L.seatH + 0.145 * S;
    const lumbarZ = backBaseZ + L.backRakeZ * 0.44;
    const lumbarPts = [
        [L.legTopX * 1.01, lumbarY, lumbarZ + 0.008 * S],
        [L.legTopX * 0.50, lumbarY, lumbarZ - 0.012 * S],
        [0, lumbarY, lumbarZ - 0.018 * S],
        [-L.legTopX * 0.50, lumbarY, lumbarZ - 0.012 * S],
        [-L.legTopX * 1.01, lumbarY, lumbarZ + 0.008 * S]
    ];
    const lumbarSlat = markNamedPart(makeMesh('bistro_back_lumbar', makeTaperedTube(lumbarPts, 0.013 * S, 16, 8, { profile: 'ribbon', aspect: 1.95, normalHint: [0, 1, 0] }), matWood));
    animGroup.add(lumbarSlat);

    // Crossed tubular X-brace (offset slightly in Z to eliminate any coplanar overlap)
    const xBotY = lumbarY - 0.010 * S;
    const xTopY = crestY + 0.005 * S;
    makeStrutBetween('bistro_back_x_1', [L.legTopX * 0.92, xBotY, lumbarZ + 0.002 * S], [-L.seatW * 0.36, xTopY, crestZ + 0.002 * S], 0.0075 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('bistro_back_x_2', [-L.legTopX * 0.92, xBotY, lumbarZ - 0.006 * S], [L.seatW * 0.36, xTopY, crestZ - 0.006 * S], 0.0075 * S, matFrame, { parent: animGroup, embed: 0.012 * S });

    // Rear brass bistro medallion & 256px cafe badge decal (hero BACK 3/4 focal point)
    const medY = (xBotY + xTopY) * 0.5;
    const medZ = (lumbarZ + crestZ) * 0.5 - 0.010 * S;
    const medGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rMedallion, -0.008 * S],
        [L.rMedallion, 0.006 * S], [L.rMedallion * 0.92, 0.009 * S], [0, 0.009 * S]
    ], 16);
    const medMesh = markNamedPart(makeMesh('bistro_back_medallion', medGeo, matBrass));
    medMesh.position.set(0, medY, medZ);
    medMesh.rotation.set(-Math.PI * 0.5, 0, 0);
    animGroup.add(medMesh);

    const badgeDia = L.rMedallion * 1.66;
    mountSurfaceDecal('bistro_back_badge_decal', medMesh, matBadge, [badgeDia, badgeDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Chunky brass bolts securing lumbar and crest slats on rear stanchions
    const backBoltCoords = [
        [L.seatW * 0.415, crestY, crestZ + 0.002 * S, 'ul'],
        [-L.seatW * 0.415, crestY, crestZ + 0.002 * S, 'ur'],
        [L.legTopX * 1.01, lumbarY, lumbarZ, 'll'],
        [-L.legTopX * 1.01, lumbarY, lumbarZ, 'lr']
    ];
    for (const [bx, by, bz, tag] of backBoltCoords) {
        const b = makeMesh(`bistro_back_bolt_${tag}`, boltGeo, matBrass);
        b.position.set(bx, by, bz - 0.012 * S);
        b.rotation.set(-Math.PI * 0.5, 0, 0);
        animGroup.add(b);
    }

    // 5. Asymmetric focal accents: right-side brass handbag hook + left-rear clip-on warm cafe micro-lantern
    const hookX = -L.apronRx * 0.98;
    const hookPts = [
        [hookX + 0.012 * S, L.apronY, 0.04 * S],
        [hookX - 0.022 * S, L.apronY - 0.006 * S, 0.04 * S],
        [hookX - 0.032 * S, L.apronY - 0.032 * S, 0.04 * S],
        [hookX - 0.016 * S, L.apronY - 0.046 * S, 0.04 * S],
        [hookX - 0.006 * S, L.apronY - 0.034 * S, 0.04 * S]
    ];
    const bagHook = markNamedPart(makeMesh('bistro_bag_hook', makeTaperedTube(hookPts, 0.0055 * S, 12, 6), matBrass));
    animGroup.add(bagHook);

    const clipX = L.seatW * 0.42;
    const clipY = L.backH - 0.145 * S;
    const clipZ = backTopZ + 0.012 * S;
    const nightClipBody = makeMesh('bistro_night_clip_body', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.032 * S, 0.006 * S, 2, 2.4)), matBrass);
    nightClipBody.position.set(clipX + 0.012 * S, clipY, clipZ);
    const nightClipGlow = makeMesh('bistro_night_clip_glow', new THREE.SphereGeometry(0.013 * S, 10, 8), matGlow, false);
    nightClipGlow.position.set(clipX + 0.018 * S, clipY - 0.014 * S, clipZ + 0.010 * S);
    animGroup.add(nightClipBody, nightClipGlow);

    // 6. Optional plump tufted seat cushion + piping + rear tie straps
    if (hasCushion) {
        const cushY = L.seatH + L.cushionH * 0.44;
        const cushW = L.seatW * 0.84;
        const cushD = L.seatD * 0.82;
        const cushMesh = markNamedPart(makeMesh('bistro_cushion_main', makeRoundedBox(cushW, L.cushionH, cushD, 0.020 * S, 3, 2.2), matCushion));
        cushMesh.position.set(0, cushY, 0.006 * S);
        animGroup.add(cushMesh);

        const pipePts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * (cushW * 0.485);
            const pz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * (cushD * 0.485) + 0.006 * S;
            pipePts.push([px, cushY, pz]);
        }
        const piping = makeMesh('bistro_cushion_piping', makeTaperedTube(pipePts, 0.0052 * S, 24, 6, { closed: true }), matPiping);
        const tuftBtn = makeMesh('bistro_cushion_tuft', boltGeo, matBrass);
        tuftBtn.scale.set(1.35, 1.0, 1.35);
        tuftBtn.position.set(0, cushY + L.cushionH * 0.45, 0.006 * S);
        animGroup.add(piping, tuftBtn);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const tiePts = [
                [sx * cushW * 0.38, cushY, -cushD * 0.42],
                [sx * L.legTopX * 0.98, cushY + 0.006 * S, backBaseZ + 0.012 * S],
                [sx * L.legTopX * 1.04, cushY + 0.004 * S, backBaseZ - 0.018 * S]
            ];
            const tie = makeMesh(`bistro_cushion_tie_${tag}`, makeTaperedTube(tiePts, 0.0065 * S, 10, 6, { profile: 'strap', aspect: 0.45 }), matPiping);
            animGroup.add(tie);
        }
    }

    // 7. Optional curved bentwood cafe armrests
    if (hasArmrests) {
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const armBackZ = backBaseZ + L.backRakeZ * 0.62;
            const armPts = [
                [sx * L.seatW * 0.425, L.armH + 0.006 * S, armBackZ],
                [sx * L.seatW * 0.495, L.armH, 0.0],
                [sx * L.seatW * 0.505, L.armH - 0.016 * S, L.seatD * 0.25],
                [sx * L.seatW * 0.485, L.seatH + 0.095 * S, L.seatD * 0.28],
                [sx * L.rimRx * 0.94, L.seatH - 0.016 * S, L.seatD * 0.22]
            ];
            const armMesh = markNamedPart(makeMesh(`bistro_armrest_${tag}`, makeTaperedTube(armPts, 0.0135 * S, 20, 8), matFrame));
            const armPadPts = [
                [sx * L.seatW * 0.460, L.armH + 0.012 * S, armBackZ + 0.04 * S],
                [sx * L.seatW * 0.495, L.armH + 0.010 * S, 0.01 * S],
                [sx * L.seatW * 0.502, L.armH - 0.002 * S, L.seatD * 0.20]
            ];
            const armPad = makeMesh(`bistro_armpad_${tag}`, makeTaperedTube(armPadPts, 0.011 * S, 12, 8, { profile: 'ribbon', aspect: 1.75, normalHint: [1, 0, 0] }), matWood);
            const armBolt = makeMesh(`bistro_arm_bolt_${tag}`, boltGeo, matBrass);
            armBolt.position.set(sx * (L.seatW * 0.425 + 0.012 * S), L.armH + 0.006 * S, armBackZ);
            armBolt.rotation.set(0, 0, -sx * Math.PI * 0.5);
            animGroup.add(armMesh, armPad, armBolt);
        }
    }

    ferruleGeo.dispose();
    glideGeo.dispose();
    boltGeo.dispose();
    medGeo.dispose();

    const seatSocketY = hasCushion ? L.seatH + L.cushionH * 0.85 : L.seatH;
    addSocket('seat_point', animGroup, [0, seatSocketY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_bistro_chair', type: 'box', parentNode: animGroup, layer: 'prop' });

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