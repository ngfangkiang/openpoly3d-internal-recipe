// Asset: striped_casino_chip | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'striped_casino_chip',
    name: 'Striped Casino Chip',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_token', 'stackable_prop'],
    sceneTags: ['casino', 'chip', 'poker', 'boardgame', 'token', 'striped', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        denomination: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'royal_blue', 'emerald_club', 'high_roller'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasVelvetBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic $5 Stack', values: { denomination: 'classic_red', accentColor: '', stackCount: 3, hasVelvetBase: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single $25 Chip', values: { denomination: 'royal_blue', accentColor: '', stackCount: 1, hasVelvetBase: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Roller $500 Tower', values: { denomination: 'high_roller', accentColor: '', stackCount: 5, hasVelvetBase: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'UV Luminous Club Stack', values: { denomination: 'emerald_club', accentColor: '#00E5FF', stackCount: 4, hasVelvetBase: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Double High Roller', values: { denomination: 'high_roller', accentColor: '#FF3B6B', stackCount: 2, hasVelvetBase: false, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['poker_playing_cards', 'ivory_casino_dice', 'velvet_chip_tray', 'brass_dealer_button'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, mountPivotAtLocal, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const denomination = pick(options.denomination, ['classic_red', 'royal_blue', 'emerald_club', 'high_roller'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackCount = clampInt(options.stackCount, 1, 5, 3);
    const hasVelvetBase = options.hasVelvetBase !== undefined ? Boolean(options.hasVelvetBase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ denomination, accentColor, stackCount, hasVelvetBase, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_red: { body: '#C93B4B', stripe: '#FFF6E5', metal: '#D4A24C', velvet: '#245C3E', glow: '#FF9E2C', valueText: '$5', title: 'ROYAL CLUB' },
        royal_blue: { body: '#2F6FD6', stripe: '#FFF6E5', metal: '#B8C4D0', velvet: '#1F3A5F', glow: '#00E5FF', valueText: '$25', title: 'GRAND SALON' },
        emerald_club: { body: '#3B8C5A', stripe: '#F4DFB6', metal: '#D4A24C', velvet: '#6B2433', glow: '#2EE6A6', valueText: '$100', title: 'EMERALD VIP' },
        high_roller: { body: '#2E333B', stripe: '#C93B4B', metal: '#E6B84C', velvet: '#5A1E2B', glow: '#FF9E2C', valueText: '$500', title: 'HIGH ROLLER' }
    };
    const pal = PALETTES[denomination] || PALETTES.classic_red;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const glowHex = resolveHex(accentColor, pal.glow);

    const rChip = 0.165 * S;
    const chipH = 0.046 * S;
    const rInlay = rChip * 0.58;
    const rPlaque = rInlay - 0.007 * S;
    const rBase = rChip * 1.24;
    const baseH = hasVelvetBase ? 0.036 * S : 0;
    const baseTopY = hasVelvetBase ? baseH - 0.003 * S : 0;
    const chipStepY = chipH - 0.0018 * S;
    const stackTopY = baseTopY + (stackCount - 1) * chipStepY + chipH;

    const L = strictLayout({
        S,
        rChip,
        chipH,
        rInlay,
        rPlaque,
        rBase,
        baseH,
        stackCount,
        hasVelvetBase,
        baseTopY,
        chipStepY,
        stackTopY,
        totalH: stackTopY + 0.006 * S
    });

    const matChipBody = makeMat('mat_chip_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.54,
        metalness: 0.02,
        microKind: 'leather',
        aoAxis: 'radial_y'
    });
    const matChipStripe = makeMat('mat_chip_stripe', 'secondary_trim', {
        color: stripeHex,
        roughness: 0.38,
        metalness: 0.04,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_chip_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPlaque = makeMat('mat_chip_plaque', 'secondary_trim', {
        color: '#FFF6E5',
        roughness: 0.44,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_chip_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matWood = makeMat('mat_coaster_wood', 'wood_natural', {
        color: '#6E4726',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matVelvet = makeMat('mat_coaster_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });

    const matDecal = makeCanvasDecal('mat_chip_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.47;

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.body;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.014;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = pal.body;
        ctx.font = `900 ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.valueText, cx, cy - h * 0.02, w * 0.56);

        ctx.fillStyle = '#3A414A';
        ctx.font = `700 ${Math.round(w * 0.062)}px sans-serif`;
        ctx.fillText(pal.title, cx, cy + h * 0.20, w * 0.54);

        const suits = ['\u2660', '\u2665', '\u2666', '\u2663'];
        ctx.font = `700 ${Math.round(w * 0.085)}px sans-serif`;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 - Math.PI * 0.5;
            const sx = cx + Math.cos(a) * r * 0.62;
            const sy = cy + Math.sin(a) * r * 0.62;
            ctx.fillStyle = (i === 1 || i === 2) ? '#C93B4B' : '#2E333B';
            ctx.fillText(suits[i], sx, sy, w * 0.12);
        }
    }, {
        width: 512,
        height: 512,
        roughness: 0.42,
        metalness: 0.04,
        clipCircle: true,
        transparent: true,
        alphaTest: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.denomination] || PALETTES.classic_red;
        const stHex = rHex(applied.accentColor, p.stripe);
        const glHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chip_body) matByName.mat_chip_body.color.set(p.body);
        if (matByName.mat_chip_stripe) matByName.mat_chip_stripe.color.set(stHex);
        if (matByName.mat_chip_metal) matByName.mat_chip_metal.color.set(p.metal);
        if (matByName.mat_coaster_velvet) matByName.mat_coaster_velvet.color.set(p.velvet);
        if (matByName.mat_chip_glow) {
            matByName.mat_chip_glow.color.set(glHex);
            setDayEmissive(matByName.mat_chip_glow, glHex, 0.22);
            setNightEmissive(matByName.mat_chip_glow, glHex, 1.45);
        }
    });

    if (L.hasVelvetBase) {
        const woodBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBase * 0.94, 0],
            [L.rBase, L.baseH * 0.28],
            [L.rBase * 0.99, L.baseH * 0.84],
            [L.rBase * 0.92, L.baseH],
            [L.rBase * 0.84, L.baseH],
            [L.rBase * 0.82, L.baseH - 0.008 * S],
            [0, L.baseH - 0.008 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('coaster_wood_base', woodBaseGeo, matWood)));
        woodBaseGeo.dispose();

        const velvetPadGeo = makeLatheProfile([
            [0, L.baseH - 0.009 * S],
            [L.rBase * 0.825, L.baseH - 0.009 * S],
            [L.rBase * 0.815, L.baseH - 0.002 * S],
            [0, L.baseH - 0.002 * S]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('coaster_velvet_pad', velvetPadGeo, matVelvet)));
        velvetPadGeo.dispose();

        const coasterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.83, L.baseH - 0.004 * S],
            [L.rBase * 0.925, L.baseH - 0.004 * S],
            [L.rBase * 0.925, L.baseH + 0.004 * S],
            [L.rBase * 0.83, L.baseH + 0.004 * S]
        ], 24));
        animGroup.add(makeMesh('coaster_brass_rim', coasterRimGeo, matBrass));
        coasterRimGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.3));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5 + Math.PI * 0.25;
            const bumper = makeMesh(`coaster_brass_clasp_${b + 1}`, bumperGeo, matBrass);
            bumper.position.set(Math.cos(ang) * (L.rBase - 0.004 * S), L.baseH * 0.50, Math.sin(ang) * (L.rBase - 0.004 * S));
            bumper.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(bumper);
        }
        bumperGeo.dispose();
    }

    const chipBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rInlay, 0],
        [L.rInlay + 0.006 * S, 0.003 * S],
        [L.rChip - 0.008 * S, 0],
        [L.rChip, 0.007 * S],
        [L.rChip, L.chipH - 0.007 * S],
        [L.rChip - 0.008 * S, L.chipH],
        [L.rInlay + 0.008 * S, L.chipH],
        [L.rInlay, L.chipH - 0.0045 * S],
        [0, L.chipH - 0.0045 * S]
    ], 24));

    const sideStripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.chipH - 0.006 * S, 0.018 * S, 0.004 * S, 1, 2.35));
    const edgePipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.chipH * 0.44, 0.012 * S, 0.003 * S, 1, 2.3));

    let topChipCenter = [0, L.stackTopY, 0];
    let topChipYaw = 0;

    for (let idx = 0; idx < L.stackCount; idx++) {
        const isTop = idx === L.stackCount - 1;
        const y0 = L.baseTopY + idx * L.chipStepY;
        const offX = idx === 0 ? 0 : (rand() - 0.5) * 0.018 * S;
        const offZ = idx === 0 ? 0 : (rand() - 0.5) * 0.018 * S;
        const yaw = idx * 0.34 + (idx === 0 ? 0 : (rand() - 0.5) * 0.14);

        const bodyMesh = makeMesh(`chip_${idx + 1}_body`, chipBodyGeo, matChipBody);
        bodyMesh.position.set(offX, y0, offZ);
        bodyMesh.rotation.y = yaw;
        animGroup.add(idx === L.stackCount - 1 ? markNamedPart(bodyMesh) : bodyMesh);

        for (let k = 0; k < 6; k++) {
            const ang = yaw + (k * Math.PI) / 3;
            const c = Math.cos(ang);
            const s = Math.sin(ang);

            const stripe = makeMesh(`chip_${idx + 1}_edge_stripe_${k + 1}`, sideStripeGeo, matChipStripe);
            stripe.position.set(offX + c * (L.rChip - 0.004 * S), y0 + L.chipH * 0.5, offZ + s * (L.rChip - 0.004 * S));
            stripe.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(stripe);

            const pipAng = ang + Math.PI / 6;
            const pip = makeMesh(`chip_${idx + 1}_brass_pip_${k + 1}`, edgePipGeo, matBrass);
            pip.position.set(offX + Math.cos(pipAng) * (L.rChip - 0.002 * S), y0 + L.chipH * 0.5, offZ + Math.sin(pipAng) * (L.rChip - 0.002 * S));
            pip.rotation.y = -pipAng + Math.PI * 0.5;
            animGroup.add(pip);
        }

        if (isTop) {
            topChipCenter = [offX, y0 + L.chipH, offZ];
            topChipYaw = yaw;
        }
    }

    chipBodyGeo.dispose();
    sideStripeGeo.dispose();
    edgePipGeo.dispose();

    const [tx, ty, tz] = topChipCenter;

    const topStripeLen = (L.rChip - L.rInlay - 0.016 * S);
    const topStripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.007 * S, topStripeLen, 0.0025 * S, 1, 2.35));
    const rTopStripe = L.rInlay + 0.011 * S + topStripeLen * 0.5;
    for (let k = 0; k < 6; k++) {
        const ang = topChipYaw + (k * Math.PI) / 3;
        const topStripe = makeMesh(`chip_top_stripe_inlay_${k + 1}`, topStripeGeo, matChipStripe);
        topStripe.position.set(tx + Math.cos(ang) * rTopStripe, ty + 0.0015 * S, tz + Math.sin(ang) * rTopStripe);
        topStripe.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(topStripe);
    }
    topStripeGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInlay - 0.001 * S, -0.004 * S],
        [L.rInlay + 0.012 * S, -0.004 * S],
        [L.rInlay + 0.012 * S, 0.0045 * S],
        [L.rInlay - 0.001 * S, 0.0045 * S]
    ], 24));
    const bezelMesh = makeMesh('chip_top_brass_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(tx, ty, tz);
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [tx, ty, tz], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: roleProfile.idleMotion?.spinRpm || 12, spinAxis: 'y' }
    });

    const glowRingGeo = makeLatheProfile([
        [L.rPlaque, -0.0045 * S],
        [L.rInlay - 0.001 * S, -0.0045 * S],
        [L.rInlay - 0.001 * S, 0.0028 * S],
        [L.rPlaque, 0.0028 * S]
    ], 24);
    corePivot.add(markNamedPart(makeMesh('chip_luminous_accent_ring', glowRingGeo, matGlow, false)));
    glowRingGeo.dispose();

    const plaqueGeo = makeLatheProfile([
        [0, -0.005 * S],
        [L.rPlaque, -0.005 * S],
        [L.rPlaque, -0.001 * S],
        [0, -0.001 * S]
    ], 24);
    const topPlaqueMesh = makeMesh('chip_top_medallion_plaque', plaqueGeo, matPlaque);
    topPlaqueMesh.position.set(tx, ty, tz);
    topPlaqueMesh.rotation.y = topChipYaw;
    animGroup.add(markNamedPart(topPlaqueMesh));
    plaqueGeo.dispose();

    const decalDiam = L.rPlaque * 1.82;
    mountSurfaceDecal('chip_top_medallion_decal', topPlaqueMesh, matDecal, [decalDiam, decalDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_striped_casino_chip', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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