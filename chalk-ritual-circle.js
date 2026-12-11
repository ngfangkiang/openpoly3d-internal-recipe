// Asset: chalk_ritual_circle | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Ground ritual circle with dark slate backing, 512px hand-drawn chalk diagram decal,
// perimeter melted candles, counter-rotating MASK arcane rings, and volumetric summoning core.

export const meta = {
    id: 'chalk_ritual_circle',
    name: 'Chalk Ritual Circle',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_vfx', 'rotary_rune', 'ritual_summon', 'night_beacon'],
    sceneTags: ['vfx', 'ritual', 'chalk', 'circle', 'magic', 'rune', 'occult', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_arcane', options: ['ivory_arcane', 'ember_salt', 'moonlight_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.40, step: 0.15 },
        candleCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasArcaneVeil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ivory Arcane Ritual', values: { colorway: 'ivory_arcane', accentColor: '', radius: 1.05, candleCount: 5, hasArcaneVeil: true, nightMode: false } },
        compact_min: { label: 'Compact Ash Seal', values: { colorway: 'moonlight_ash', accentColor: '', radius: 0.80, candleCount: 3, hasArcaneVeil: false, nightMode: false } },
        grand_max: { label: 'Grand Ember Circle', values: { colorway: 'ember_salt', accentColor: '', radius: 1.40, candleCount: 7, hasArcaneVeil: true, nightMode: false } },
        night_or_state: { label: 'Midnight Summoning', values: { colorway: 'ivory_arcane', accentColor: '#FF3B6B', radius: 1.10, candleCount: 6, hasArcaneVeil: true, nightMode: true } },
        alt_silhouette: { label: 'Ember Salt Ring', values: { colorway: 'ember_salt', accentColor: '#FF9E2C', radius: 1.25, candleCount: 5, hasArcaneVeil: false, nightMode: false } }
    },
    relatedAssets: ['ritual_candle_cluster', 'arcane_grimoire_lectern', 'summoning_portal_vortex', 'alchemy_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeLatheProfile, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeShockwaveRingGeo, makeErodedVortexGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_arcane', 'ember_salt', 'moonlight_ash'], 'ivory_arcane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.80, 1.40, 1.05);
    const candleCount = clampInt(options.candleCount, 3, 7, 5);
    const hasArcaneVeil = options.hasArcaneVeil !== undefined ? Boolean(options.hasArcaneVeil) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, candleCount, hasArcaneVeil, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ivory_arcane: {
            slate: '#1D222B', stone: '#434A59', chalk: '#F3EFE4', wax: '#FFF5E1',
            metal: '#B58942', glow: '#7C5CFF',
            ramp: ['#FFFFFF', '#D8C7FF', '#7C5CFF', '#26135E'],
            flameRamp: ['#FFFFFF', '#FFE891', '#FF8C24', '#6E140B']
        },
        ember_salt: {
            slate: '#221C1E', stone: '#4D3D3B', chalk: '#F7E7DC', wax: '#EBD9C8',
            metal: '#C48A3B', glow: '#FF6B2B',
            ramp: ['#FFFFFF', '#FFD28A', '#FF6B2B', '#5E1108'],
            flameRamp: ['#FFFFFF', '#FFF0A6', '#FF5E1A', '#5C0B0B']
        },
        moonlight_ash: {
            slate: '#181E28', stone: '#394657', chalk: '#E4EEF5', wax: '#DDE9F2',
            metal: '#8F9EAD', glow: '#00E5FF',
            ramp: ['#FFFFFF', '#A8F4FF', '#0095FF', '#12214D'],
            flameRamp: ['#FFFFFF', '#B5F8FF', '#2BB8FF', '#102C66']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_arcane;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: radius,
        rBacking: radius * 1.06,
        rBackingFlat: radius * 1.01,
        backingH: 0.022,
        decalDiam: radius * 1.01 * 2 * 0.91,
        rRingOuter: radius * 0.90,
        rRingInner: radius * 0.54,
        rCandleRing: radius * 0.87,
        rSaucer: 0.072 * radius,
        rCandle: 0.038 * radius,
        candleBaseH: 0.14 * radius,
        rShard: 0.068 * radius,
        rOrb: 0.145 * radius,
        coreY: (hasArcaneVeil ? 0.62 : 0.34) * radius,
        vortexH: 1.05 * radius,
        spinOuterRpm: Math.max(8, Math.round((roleProfile.idleMotion?.spinRpm || 14) * 0.7)),
        spinInnerRpm: -Math.max(14, Math.round((roleProfile.idleMotion?.spinRpm || 14) * 1.35))
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texGlyph = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texVeil = makeVfxAlphaGradient('dissolve_noise', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texFlameFlip = makeVfxFlipbookTexture('stylized_flame', { cols: 4, rows: 4, cellSize: 48, steps: 4, colorRamp: pal.flameRamp });

    const matBacking = makeMat('mat_ritual_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_ritual_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matChalk = makeMat('mat_ritual_chalk', 'stone_mineral', {
        color: pal.chalk, roughness: 0.92, metalness: 0.0
    });
    const matWax = makeMat('mat_ritual_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.46, metalness: 0.02
    });
    const matHardware = makeMat('mat_ritual_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });

    const matRuneMask = makeMat('mat_ritual_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.22, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlyphMask = makeMat('mat_ritual_glyph_mask', 'emissive_core', {
        color: '#FFFFFF', map: texGlyph, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matVeilMask = makeMat('mat_ritual_veil_mask', 'emissive_core', {
        color: '#FFFFFF', map: texVeil, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.24, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matFlameMask = makeMat('mat_ritual_candle_flame', 'emissive_core', {
        color: '#FFFFFF', map: texFlameFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.75 : 0.95,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.95, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.75
    });
    const matCoreSolid = makeMat('mat_ritual_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.92, nightEmissive: glowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_ritual_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matChalkDecal = makeCanvasDecal('mat_chalk_diagram_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        const drawChalkCircle = (r, lw, alpha) => {
            for (let pass = 0; pass < 3; pass++) {
                ctx.beginPath();
                ctx.strokeStyle = pal.chalk;
                ctx.globalAlpha = alpha * (0.55 + pass * 0.18);
                ctx.lineWidth = lw * (1.15 - pass * 0.22);
                const segs = 72;
                for (let s = 0; s <= segs; s++) {
                    const a = (s / segs) * Math.PI * 2;
                    const jitter = Math.sin(s * 7.3 + pass * 11.1) * 1.4 + Math.cos(s * 13.7 + pass * 4.2) * 0.9;
                    const px = cx + Math.cos(a) * (r + jitter);
                    const py = cy + Math.sin(a) * (r + jitter);
                    if (s === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.stroke();
            }
            ctx.globalAlpha = 1.0;
        };

        const drawChalkLine = (x1, y1, x2, y2, lw, alpha) => {
            for (let pass = 0; pass < 2; pass++) {
                ctx.beginPath();
                ctx.strokeStyle = pal.chalk;
                ctx.globalAlpha = alpha * (0.7 + pass * 0.25);
                ctx.lineWidth = lw * (1.1 - pass * 0.25);
                ctx.moveTo(x1 + pass * 1.1, y1 - pass * 0.8);
                ctx.lineTo(x2 - pass * 0.9, y2 + pass * 1.0);
                ctx.stroke();
            }
            ctx.globalAlpha = 1.0;
        };

        // Soft chalk dust aura
        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.18, cx, cy, rMax);
        grad.addColorStop(0, 'rgba(255,250,240,0.16)');
        grad.addColorStop(0.55, 'rgba(243,239,228,0.08)');
        grad.addColorStop(0.86, 'rgba(243,239,228,0.14)');
        grad.addColorStop(1, 'rgba(243,239,228,0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        // Concentric hand-drawn chalk rings
        drawChalkCircle(rMax * 0.96, 6.5, 0.92);
        drawChalkCircle(rMax * 0.82, 4.5, 0.86);
        drawChalkCircle(rMax * 0.56, 4.2, 0.88);
        drawChalkCircle(rMax * 0.24, 3.6, 0.84);

        // Inscribed ritual star polygon
        const pts = Math.max(5, candleCount);
        const starR = rMax * 0.80;
        const step = pts >= 7 ? 3 : 2;
        for (let i = 0; i < pts; i++) {
            const a1 = (i / pts) * Math.PI * 2 - Math.PI * 0.5;
            const a2 = (((i + step) % pts) / pts) * Math.PI * 2 - Math.PI * 0.5;
            drawChalkLine(
                cx + Math.cos(a1) * starR, cy + Math.sin(a1) * starR,
                cx + Math.cos(a2) * starR, cy + Math.sin(a2) * starR,
                4.2, 0.88
            );
            // Vertex focal node ring
            drawChalkCircle(rMax * 0.055, 2.5, 0.0);
            ctx.beginPath();
            ctx.strokeStyle = pal.chalk;
            ctx.globalAlpha = 0.88;
            ctx.lineWidth = 3.2;
            ctx.arc(cx + Math.cos(a1) * rMax * 0.89, cy + Math.sin(a1) * rMax * 0.89, rMax * 0.052, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1.0;
        }

        // Geometric chalk runes in outer ring band
        const runeCount = 18;
        ctx.strokeStyle = pal.chalk;
        ctx.lineCap = 'round';
        for (let i = 0; i < runeCount; i++) {
            const ang = (i / runeCount) * Math.PI * 2 + 0.14;
            const rx = cx + Math.cos(ang) * rMax * 0.89;
            const ry = cy + Math.sin(ang) * rMax * 0.89;
            ctx.save();
            ctx.translate(rx, ry);
            ctx.rotate(ang + Math.PI * 0.5);
            ctx.lineWidth = 3.0;
            ctx.globalAlpha = 0.85;
            ctx.beginPath();
            const gType = i % 3;
            if (gType === 0) {
                ctx.moveTo(0, -10); ctx.lineTo(0, 10);
                ctx.moveTo(-6, -4); ctx.lineTo(6, -4);
                ctx.moveTo(0, 0); ctx.lineTo(6, 7);
            } else if (gType === 1) {
                ctx.moveTo(-6, 9); ctx.lineTo(0, -10); ctx.lineTo(6, 9);
                ctx.moveTo(-4, 2); ctx.lineTo(4, 2);
            } else {
                ctx.moveTo(-5, -9); ctx.lineTo(5, 0); ctx.lineTo(-5, 9);
                ctx.moveTo(0, -9); ctx.lineTo(0, 9);
            }
            ctx.stroke();
            ctx.restore();
        }
        ctx.globalAlpha = 1.0;

        // Inner crescent and center sigil
        ctx.strokeStyle = pal.chalk;
        ctx.lineWidth = 3.8;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.12, 0.35, Math.PI * 1.65);
        ctx.stroke();
        drawChalkLine(cx, cy - rMax * 0.22, cx, cy + rMax * 0.22, 3.0, 0.82);
        drawChalkLine(cx - rMax * 0.22, cy, cx + rMax * 0.22, cy, 3.0, 0.82);
    }, {
        size: 512, roughness: 0.90, metalness: 0.0, alphaTest: 0.18, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerMaterialEffect(matGlyphMask, { scrollUV: [0.32, 0], pulseHz: 1.35, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matVeilMask, { scrollUV: [0, -1.15], pulseHz: 1.65, pulseAmpRange: [0.72, 1.32] });
    registerMaterialEffect(matFlameMask, { flipbookGrid: [4, 4], flipbookFps: 18, pulseHz: 2.2, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_arcane;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ritual_slate) matByName.mat_ritual_slate.color.set(p.slate);
        if (matByName.mat_ritual_stone) matByName.mat_ritual_stone.color.set(p.stone);
        if (matByName.mat_ritual_chalk) matByName.mat_ritual_chalk.color.set(p.chalk);
        if (matByName.mat_ritual_wax) matByName.mat_ritual_wax.color.set(p.wax);
        if (matByName.mat_ritual_metal) matByName.mat_ritual_metal.color.set(p.metal);
        for (const [mName, dInt, nInt] of [
            ['mat_ritual_rune_mask', 0.72, 1.55],
            ['mat_ritual_glyph_mask', 0.78, 1.60],
            ['mat_ritual_veil_mask', 0.65, 1.45],
            ['mat_ritual_core_solid', 0.92, 1.80],
            ['mat_ritual_halo_blend', 0.62, 1.35],
            ['mat_chalk_diagram_decal', 0.12, 0.85]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    // Primary: Dark slate daylight-backing flagstone disc
    const backingGeo = makeLatheProfile([
        [0, 0],
        [L.rBacking, 0],
        [L.rBacking, L.backingH * 0.55],
        [L.rBackingFlat, L.backingH],
        [0, L.backingH]
    ], 32);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    // Primary Decal: 512px hand-drawn chalk ritual diagram on top of slate slab
    mountSurfaceDecal('decal_chalk_diagram', backing, matChalkDecal, [L.decalDiam, L.decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Secondary: Perimeter ritual candles with brass saucers, melted wax pillars & flipbook flames
    const candlesGroup = markNamedPart(makeGroup('ritual_candles_group'));
    animGroup.add(candlesGroup);

    const saucerGeo = makeLatheProfile([
        [0, 0],
        [L.rSaucer * 0.72, 0],
        [L.rSaucer, 0.016 * L.R],
        [L.rSaucer * 0.86, 0.022 * L.R],
        [L.rSaucer * 0.58, 0.010 * L.R],
        [0, 0.010 * L.R]
    ], 14);
    const flameGeo = makeLatheProfile([
        [0, 0],
        [0.022 * L.R, 0.024 * L.R],
        [0.018 * L.R, 0.056 * L.R],
        [0.007 * L.R, 0.088 * L.R],
        [0, 0.105 * L.R]
    ], 10);

    for (let i = 0; i < candleCount; i++) {
        const ang = (i / candleCount) * Math.PI * 2 - Math.PI * 0.5;
        const cx = Math.cos(ang) * L.rCandleRing;
        const cz = Math.sin(ang) * L.rCandleRing;
        const hScale = 0.84 + (i % 3) * 0.14 + (rand() - 0.5) * 0.08;
        const cH = L.candleBaseH * hScale;

        const saucer = makeMesh(`candle_saucer_${i + 1}`, saucerGeo, matHardware);
        saucer.position.set(cx, L.backingH - 0.006, cz);
        candlesGroup.add(saucer);

        const waxGeo = makeLatheProfile([
            [0, 0],
            [L.rCandle * 1.18, 0],
            [L.rCandle * 1.12, cH * 0.16],
            [L.rCandle * 0.96, cH * 0.55],
            [L.rCandle * 1.04, cH * 0.88],
            [L.rCandle * 0.78, cH],
            [0, cH * 0.94]
        ], 12);
        const wax = makeMesh(`candle_wax_${i + 1}`, waxGeo, matWax);
        wax.position.set(cx, L.backingH + 0.004 * L.R, cz);
        wax.rotation.y = ang + i * 0.9;
        candlesGroup.add(wax);
        waxGeo.dispose();

        const flame = makeMesh(`candle_flame_${i + 1}`, flameGeo, matFlameMask, false);
        flame.position.set(cx, L.backingH + 0.004 * L.R + cH * 0.95, cz);
        flame.userData.allowFloat = true;
        candlesGroup.add(flame);
    }
    saucerGeo.dispose();
    flameGeo.dispose();

    // Tertiary Hero Asymmetry: Chalk powder bowl, broken chalk sticks & carved talisman stone on perimeter
    const asymAng = Math.PI * 0.28;
    const bowlX = Math.cos(asymAng) * L.rBackingFlat * 0.86;
    const bowlZ = Math.sin(asymAng) * L.rBackingFlat * 0.86;
    const bowlGeo = makeLatheProfile([
        [0, 0],
        [0.064 * L.R, 0],
        [0.088 * L.R, 0.044 * L.R],
        [0.082 * L.R, 0.056 * L.R],
        [0.066 * L.R, 0.048 * L.R],
        [0.046 * L.R, 0.018 * L.R],
        [0, 0.018 * L.R]
    ], 14);
    const chalkBowl = markNamedPart(makeMesh('ritual_chalk_bowl', bowlGeo, matStone));
    chalkBowl.position.set(bowlX, L.backingH - 0.006, bowlZ);
    animGroup.add(chalkBowl);
    bowlGeo.dispose();

    const moundGeo = makeLatheProfile([
        [0, 0],
        [0.062 * L.R, 0],
        [0.045 * L.R, 0.022 * L.R],
        [0.018 * L.R, 0.036 * L.R],
        [0, 0.040 * L.R]
    ], 12);
    const chalkMound = makeMesh('ritual_chalk_powder', moundGeo, matChalk);
    chalkMound.position.set(bowlX, L.backingH + 0.014 * L.R, bowlZ);
    animGroup.add(chalkMound);
    moundGeo.dispose();

    const stickGeo = makeLatheProfile([
        [0, 0],
        [0.013 * L.R, 0],
        [0.012 * L.R, 0.085 * L.R],
        [0.009 * L.R, 0.092 * L.R],
        [0, 0.092 * L.R]
    ], 8);
    for (let s = 0; s < 2; s++) {
        const stick = makeMesh(`ritual_chalk_stick_${s + 1}`, stickGeo, matChalk);
        stick.position.set(bowlX + (s === 0 ? -0.10 : -0.06) * L.R, L.backingH + 0.006 * L.R, bowlZ + (s === 0 ? 0.07 : 0.11) * L.R);
        stick.rotation.set(Math.PI * 0.5, 0.45 + s * 0.72, 0.05);
        animGroup.add(stick);
    }
    stickGeo.dispose();

    const talismanAng = -Math.PI * 0.72;
    const talismanGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * L.R, 0.028 * L.R, 0.19 * L.R, 0.010 * L.R, 2));
    const talisman = markNamedPart(makeMesh('ritual_talisman_tablet', talismanGeo, matStone));
    talisman.position.set(Math.cos(talismanAng) * L.rBackingFlat * 0.84, L.backingH + 0.006 * L.R, Math.sin(talismanAng) * L.rBackingFlat * 0.84);
    talisman.rotation.set(0.03, talismanAng + 0.35, -0.02);
    animGroup.add(talisman);
    talismanGeo.dispose();

    // Rotary Mechanism: Outer Counter-Rotating Ground Rune Ring & Floating Carved Rune Shards
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.backingH + 0.014, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: L.spinOuterRpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    for (let a = 0; a < 3; a++) {
        const outerArcGeo = makeShockwaveRingGeo(L.rRingOuter * 0.76, L.rRingOuter * 0.96, 0.042 * L.R, {
            arcDeg: 104, startDeg: a * 120, waveCount: 2
        });
        const outerArc = makeMesh(`vfx_outer_rune_arc_${a + 1}`, outerArcGeo, matRuneMask, false);
        outerArc.userData.allowFloat = true;
        ringOuterPivot.add(outerArc);
        outerArcGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rShard, 0)));
    for (let i = 0; i < candleCount; i++) {
        const ang = (i / candleCount) * Math.PI * 2 + Math.PI / candleCount;
        const sh = makeMesh(`vfx_rune_shard_${i + 1}`, shardGeo, matStone);
        sh.position.set(
            Math.cos(ang) * L.rRingOuter * 0.80,
            (0.20 + (i % 2) * 0.14) * L.R,
            Math.sin(ang) * L.rRingOuter * 0.80
        );
        sh.rotation.set(0.22, ang, 0.18);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    // Rotary Mechanism: Inner Counter-Rotating Arcane Glyph Band & Optional Summoning Veil
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.15 * L.R, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: L.spinInnerRpm, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));

    const innerBandH = (hasArcaneVeil ? 0.15 : 0.055) * L.R;
    for (let a = 0; a < 3; a++) {
        const innerArcGeo = makeShockwaveRingGeo(L.rRingInner * 0.84, L.rRingInner * 1.06, innerBandH, {
            arcDeg: 106, startDeg: a * 120 + 25, waveCount: 3
        });
        const innerArc = makeMesh(`vfx_inner_glyph_arc_${a + 1}`, innerArcGeo, matGlyphMask, false);
        innerArc.userData.allowFloat = true;
        ringInnerPivot.add(innerArc);
        innerArcGeo.dispose();
    }

    if (hasArcaneVeil) {
        const veilGeo = makeErodedVortexGeo(0.24 * L.R, 0.62 * L.R, L.vortexH, {
            radialSeg: 20, heightSeg: 8, twistTurns: 1.15, waistPinch: 0.22
        });
        const veilMesh = markNamedPart(makeMesh('vfx_summoning_veil', veilGeo, matVeilMask, false));
        veilMesh.position.set(0, -0.08 * L.R, 0);
        veilMesh.userData.allowFloat = true;
        ringInnerPivot.add(veilMesh);
        veilGeo.dispose();
    }

    // Prismatic Y-Bobbing Focal Summoning Core (Single BLEND Halo Cap)
    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055, bobHz: 0.9 }
    }));

    const orbGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 1));
    const coreShell = makeVolumetricShellPair('vfx_summon_core', orbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    floatPivot.add(coreShell.group);
    orbGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * L.R, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_core_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(
            Math.cos(ma) * 0.28 * L.R,
            (m % 2 === 0 ? 0.11 : -0.11) * L.R,
            Math.sin(ma) * 0.28 * L.R
        );
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(backing, { name: 'col_ritual_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_ritual_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}