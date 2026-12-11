// Asset: melodica | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted 32-key air-reed melodica showcase with optional studio display stand,
// skinned flexible blow-tube / direct / curved mouthpiece variants, and acoustic LED accent.

export const meta = {
    id: 'melodica',
    name: 'Studio Air-Reed Melodica',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'product_display'],
    sceneTags: ['melodica', 'pianica', 'keyboard', 'music', 'instrument', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pianica_sky', options: ['pianica_sky', 'studio_noir', 'vintage_crimson', 'mint_pastel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        octaveSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        mouthpieceStyle: { type: 'select', group: 'structure', default: 'flexible_hose', options: ['flexible_hose', 'direct_short', 'curved_pipe'] },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sky Blue Pianica Showcase', values: { colorway: 'pianica_sky', accentColor: '', octaveSpan: 1.0, mouthpieceStyle: 'flexible_hose', hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Tabletop Compact', values: { colorway: 'mint_pastel', accentColor: '', octaveSpan: 0.85, mouthpieceStyle: 'direct_short', hasDisplayStand: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Pro Noir Stage Edition', values: { colorway: 'studio_noir', accentColor: '', octaveSpan: 1.15, mouthpieceStyle: 'flexible_hose', hasDisplayStand: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Studio Session', values: { colorway: 'studio_noir', accentColor: '#00E5FF', octaveSpan: 1.05, mouthpieceStyle: 'curved_pipe', hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Crimson Soloist', values: { colorway: 'vintage_crimson', accentColor: '#FF9E2C', octaveSpan: 1.0, mouthpieceStyle: 'curved_pipe', hasDisplayStand: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['concert_grand_piano', 'studio_condenser_mic', 'vintage_acoustic_guitar', 'stage_synth_keyboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSkinnedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pianica_sky', 'studio_noir', 'vintage_crimson', 'mint_pastel'], 'pianica_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const octaveSpan = clamp(options.octaveSpan, 0.85, 1.15, 1.0);
    const mouthpieceStyle = pick(options.mouthpieceStyle, ['flexible_hose', 'direct_short', 'curved_pipe'], 'flexible_hose');
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, octaveSpan, mouthpieceStyle, hasDisplayStand, nightMode, scale: S });

    const PALETTES = {
        pianica_sky: { body: '#2F80D8', lower: '#1E2633', metal: '#CFD8E2', hose: '#EAEFF5', plinth: '#232934', glow: '#00E5FF', badgeBg: '#10243E' },
        studio_noir: { body: '#282D36', lower: '#181B22', metal: '#D4A24C', hose: '#2C313A', plinth: '#1E222A', glow: '#FF9E2C', badgeBg: '#12151C' },
        vintage_crimson: { body: '#C43846', lower: '#2B2124', metal: '#D8B268', hose: '#F2E8D8', plinth: '#2A2220', glow: '#FF9E2C', badgeBg: '#3A1118' },
        mint_pastel: { body: '#48A88A', lower: '#24302E', metal: '#D6DFE6', hose: '#F2F7F5', plinth: '#263230', glow: '#4AF2B8', badgeBg: '#14322A' }
    };
    const pal = PALETTES[colorway] || PALETTES.pianica_sky;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const tiltX = hasDisplayStand ? 0.36 : 0.0;
    const L = strictLayout({
        S,
        bodyW: 0.94 * octaveSpan * S,
        bodyD: 0.28 * S,
        bodyH: 0.125 * S,
        upperH: 0.072 * S,
        lowerH: 0.056 * S,
        keybedW: 0.82 * octaveSpan * S,
        keybedD: 0.155 * S,
        keybedZ: 0.052 * S,
        deckD: 0.125 * S,
        deckZ: -0.072 * S,
        plinthW: 0.78 * octaveSpan * S,
        plinthH: 0.105 * S,
        plinthD: 0.44 * S,
        melodicaY: hasDisplayStand ? 0.285 * S : 0.082 * S,
        tiltX,
        rCollar: 0.026 * S,
        rHose: 0.0155 * S,
        rButton: 0.018 * S,
        rFoot: 0.022 * S,
        rScrew: 0.0085 * S
    });

    const matBody = makeMat('mat_melodica_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.06,
        hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matLower = makeMat('mat_melodica_lower', 'secondary_trim', {
        color: pal.lower, roughness: 0.76, metalness: 0.04, microKind: 'rubber'
    });
    const matIvory = makeMat('mat_melodica_ivory', 'primary_surface', {
        color: '#F7F3E8', roughness: 0.22, metalness: 0.02,
        hdrClearcoat: 0.60, hdrClearcoatRoughness: 0.16
    });
    const matEbony = makeMat('mat_melodica_ebony', 'secondary_trim', {
        color: '#1C2028', roughness: 0.36, metalness: 0.04
    });
    const matMetal = makeMat('mat_melodica_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_melodica_rubber', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matHose = makeMat('mat_melodica_hose', 'secondary_trim', {
        color: pal.hose, roughness: 0.54, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_melodica_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pianica_sky;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_melodica_body) matByName.mat_melodica_body.color.set(p.body);
        if (matByName.mat_melodica_lower) matByName.mat_melodica_lower.color.set(p.lower);
        if (matByName.mat_melodica_metal) matByName.mat_melodica_metal.color.set(p.metal);
        if (matByName.mat_melodica_rubber) matByName.mat_melodica_rubber.color.set(p.plinth);
        if (matByName.mat_melodica_hose) matByName.mat_melodica_hose.color.set(p.hose);
        if (matByName.mat_melodica_glow) {
            matByName.mat_melodica_glow.color.set(g);
            setDayEmissive(matByName.mat_melodica_glow, g, 0.22);
            setNightEmissive(matByName.mat_melodica_glow, g, 1.45);
        }
    });

    // ---- Optional Studio Display Plinth & Angled Cradle ----
    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh(
            'stand_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'stand_plinth_trim',
            makeRoundedBox(L.plinthW * 0.92, 0.016 * S, L.plinthD * 0.88, 0.008 * S, 2, 2.5),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(plinthTrim);

        const standFootGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.032 * S, 0.014 * S], [0.024 * S, 0.020 * S], [0, 0.020 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const sf = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, standFootGeo, matMetal);
                sf.position.set(sx * (L.plinthW * 0.41), 0, sz * (L.plinthD * 0.37));
                animGroup.add(sf);
            }
        }
        standFootGeo.dispose();

        // Front specification plaque mounted strictly on plinth +Z face
        const plaqueBezel = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.068 * S, 0.034 * S, 0.009 * S, 2, 2.55),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_melodica_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.badgeBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MELODICA 32', w * 0.5, h * 0.38, w * 0.86);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('FREE-REED ACOUSTIC SERIES', w * 0.5, h * 0.72, w * 0.86);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueBezel, matPlaque, [0.26 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Twin sculpted cradle brackets supporting the tilted melodica
        const cradleProfile = [
            [-0.11 * S, 0],
            [0.11 * S, 0],
            [0.12 * S, 0.095 * S],
            [0.095 * S, 0.145 * S],
            [0.075 * S, 0.118 * S],
            [-0.085 * S, 0.178 * S],
            [-0.115 * S, 0.195 * S],
            [-0.125 * S, 0.11 * S]
        ];
        const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradleProfile, 0.032 * S, 0.007 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }));
        const padGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.21 * S, 0.006 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const cx = sx * (L.plinthW * 0.31);
            const arm = markNamedPart(makeMesh(`stand_cradle_${tag}`, cradleGeo, matMetal));
            arm.position.set(cx, L.plinthH - 0.008 * S, 0.005 * S);
            animGroup.add(arm);

            const pad = makeMesh(`stand_pad_${tag}`, padGeo, matRubber);
            pad.position.set(cx, L.melodicaY - 0.058 * S, 0.008 * S);
            pad.rotation.x = L.tiltX;
            animGroup.add(pad);
        }
        cradleGeo.dispose();
        padGeo.dispose();

        // Crossbar tie between twin cradle arms
        makeStrutBetween(
            'stand_cradle_crossbar',
            [-L.plinthW * 0.31, L.plinthH + 0.075 * S, -0.02 * S],
            [L.plinthW * 0.31, L.plinthH + 0.075 * S, -0.02 * S],
            0.013 * S, matMetal, { parent: animGroup, embed: 0.015 * S }
        );
    }

    // ---- Melodica Primary Root Pivot (Zeroed Rest Pose) ----
    const melodicaPivot = markNamedPart(mountPivotAtLocal('melodica_pivot', animGroup, [0, L.melodicaY, 0], {
        role: 'showcase_body', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 20], y: [-35, 35] }
    }));
    const melodicaHost = makeOffsetGroup(melodicaPivot, 'melodica_tilt_offset', { rot: [L.tiltX, 0, 0] });

    // 1. Lower Molded Chassis Shell (stepped slightly inward from upper lip for crisp parting seam)
    const lowerShell = markNamedPart(makeMesh(
        'melodica_lower_shell',
        makeRoundedBox(L.bodyW - 0.010 * S, L.lowerH, L.bodyD - 0.010 * S, 0.018 * S, 2, 2.55, 1.03),
        matLower
    ));
    lowerShell.position.set(0, -L.lowerH * 0.5 + 0.004 * S, 0);
    melodicaHost.add(lowerShell);

    // 2. Mid Chrome Seam Trim Ring
    const seamTrim = makeMesh(
        'melodica_seam_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.004 * S, 0.014 * S, L.bodyD + 0.004 * S, 0.007 * S, 2, 2.6)),
        matMetal
    );
    seamTrim.position.set(0, 0.004 * S, 0);
    melodicaHost.add(seamTrim);

    // 3. Upper Resonant Reed Chamber Deck (-Z half behind keyboard)
    const upperDeck = markNamedPart(makeMesh(
        'melodica_upper_deck',
        makeRoundedBox(L.bodyW, L.upperH, L.deckD, 0.022 * S, 3, 2.5, 0.96),
        matBody
    ));
    upperDeck.position.set(0, L.upperH * 0.5, L.deckZ);
    melodicaHost.add(upperDeck);

    // 4. Keybed Recessed Frame & Side Cheek Blocks (+Z half holding piano keys)
    const keybedBase = makeMesh(
        'melodica_keybed_tray',
        makeRecessedPanel(L.keybedW + 0.036 * S, 0.042 * S, L.keybedD + 0.016 * S, 0.016 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }),
        matLower
    );
    keybedBase.position.set(0, 0.018 * S, L.keybedZ);
    melodicaHost.add(keybedBase);

    const cheekW = (L.bodyW - L.keybedW) * 0.5 + 0.008 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'treble' : 'bass';
        const cheek = markNamedPart(makeMesh(
            `melodica_cheek_${tag}`,
            makeRoundedBox(cheekW, L.upperH * 0.86, L.keybedD + 0.022 * S, 0.016 * S, 2, 2.5),
            matBody
        ));
        cheek.position.set(sx * (L.bodyW * 0.5 - cheekW * 0.5), L.upperH * 0.43, L.keybedZ + 0.004 * S);
        melodicaHost.add(cheek);
    }

    // Front lip molding under keys
    const frontLip = makeMesh(
        'melodica_front_lip',
        makeRoundedBox(L.bodyW - 0.008 * S, 0.022 * S, 0.020 * S, 0.008 * S, 2, 2.5),
        matBody
    );
    frontLip.position.set(0, 0.012 * S, L.bodyD * 0.5 - 0.008 * S);
    melodicaHost.add(frontLip);

    // Subtle localized acoustic LED accent strip along keybed-to-deck bridge (<= 10% accent)
    const ledStrip = makeMesh(
        'melodica_acoustic_led',
        makeRoundedBox(L.keybedW * 0.96, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    ledStrip.position.set(0, L.upperH * 0.72, L.deckZ + L.deckD * 0.5 + 0.002 * S);
    melodicaHost.add(ledStrip);

    // 5. Recessed Top Acoustic Sound Grille + Angled Brass/Chrome Louver Slats
    const grilleW = L.bodyW * 0.44;
    const grilleD = L.deckD * 0.56;
    const grilleX = L.bodyW * 0.14;
    const grilleBay = markNamedPart(makeMesh(
        'melodica_sound_grille',
        makeRecessedPanel(grilleW, 0.024 * S, grilleD, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }),
        matLower
    ));
    grilleBay.position.set(grilleX, L.upperH - 0.004 * S, L.deckZ);
    melodicaHost.add(grilleBay);

    const louverCount = 7;
    const louverW = (grilleW - 0.044 * S) / louverCount;
    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(louverW * 0.46, 0.010 * S, grilleD - 0.026 * S, 0.003 * S, 1, 2.4));
    for (let i = 0; i < louverCount; i++) {
        const lx = grilleX - (grilleW - 0.044 * S) * 0.5 + (i + 0.5) * louverW;
        const slat = makeMesh(`melodica_louver_${i + 1}`, louverGeo, matMetal);
        slat.position.set(lx, L.upperH + 0.003 * S, L.deckZ);
        slat.rotation.z = -0.22;
        melodicaHost.add(slat);
    }
    louverGeo.dispose();

    // Inner glow diffuser tucked inside acoustic grille
    const grilleGlow = makeMesh(
        'melodica_grille_diffuser',
        makeRoundedBox(grilleW - 0.036 * S, 0.006 * S, grilleD - 0.032 * S, 0.002 * S, 1, 2.4),
        matGlow,
        false
    );
    grilleGlow.position.set(grilleX, L.upperH - 0.008 * S, L.deckZ);
    melodicaHost.add(grilleGlow);

    // 6. Top Brand Badge Plaque + 512px Canvas Decal
    const badgeW = L.bodyW * 0.30;
    const badgeD = L.deckD * 0.50;
    const badgeX = -L.bodyW * 0.24;
    const badgePlate = markNamedPart(makeMesh(
        'melodica_brand_plate',
        makeRoundedBox(badgeW, 0.014 * S, badgeD, 0.005 * S, 2, 2.55),
        matMetal
    ));
    badgePlate.position.set(badgeX, L.upperH + 0.003 * S, L.deckZ);
    melodicaHost.add(badgePlate);

    const matBrandDecal = makeCanvasDecal('mat_melodica_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AIRTONE 32', w * 0.5, h * 0.42, w * 0.84);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CONCERT MELODICA', w * 0.5, h * 0.76, w * 0.84);
    }, { width: 512, height: 192 });
    mountSurfaceDecal('melodica_brand_decal', badgePlate, matBrandDecal, [badgeW * 0.88, badgeD * 0.80], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: melodicaHost
    });

    // 7. Sculpted Piano Keyboard: 19 Ivory White Keys + 13 Raised Ebony Black Keys (32-Key F3-C6)
    const whiteCount = 19;
    const keyPitch = L.keybedW / whiteCount;
    const whiteW = keyPitch * 0.88;
    const whiteH = 0.024 * S;
    const whiteD = L.keybedD * 0.90;
    const whiteKeyGeo = makeRoundedBox(whiteW, whiteH, whiteD, 0.005 * S, 1, 2.5);
    const keyStartX = -L.keybedW * 0.5 + keyPitch * 0.5;
    const whiteY = 0.036 * S;
    const whiteZ = L.keybedZ + 0.002 * S;

    for (let i = 0; i < whiteCount; i++) {
        const kx = keyStartX + i * keyPitch;
        const wk = makeMesh(`melodica_white_key_${i + 1}`, whiteKeyGeo, matIvory);
        // Subtle expressive micro-press on C-major chord notes for living showcase feel
        const isPressed = (i === 4 || i === 6 || i === 8);
        wk.position.set(kx, whiteY - (isPressed ? 0.005 * S : 0), whiteZ);
        if (isPressed) wk.rotation.x = 0.055;
        melodicaHost.add(wk);
    }
    whiteKeyGeo.dispose();

    // Standard F3-to-C6 black key gap indices (between white key i and i+1)
    // White notes from F: F(0) G(1) A(2) B(3) | C(4) D(5) E(6) | F(7) G(8) A(9) B(10) | C(11) D(12) E(13) | F(14) G(15) A(16) B(17) C(18)
    const blackGapIndices = [0, 1, 2, 4, 5, 7, 8, 9, 11, 12, 14, 15, 16];
    const blackW = keyPitch * 0.56;
    const blackH = 0.024 * S;
    const blackD = whiteD * 0.58;
    const blackKeyGeo = makeRoundedBox(blackW, blackH, blackD, 0.004 * S, 1, 2.45, 0.86);
    const blackY = whiteY + whiteH * 0.5 + blackH * 0.34;
    const blackZ = whiteZ - (whiteD - blackD) * 0.5 - 0.004 * S;

    for (const [idx, gapIdx] of blackGapIndices.entries()) {
        const bx = keyStartX + (gapIdx + 0.5) * keyPitch;
        const bk = makeMesh(`melodica_black_key_${idx + 1}`, blackKeyGeo, matEbony);
        bk.position.set(bx, blackY, blackZ);
        melodicaHost.add(bk);
    }
    blackKeyGeo.dispose();

    // 8. Chunky Corner Screws along Upper Deck
    const screwGeo = makeLatheProfile([
        [0, 0], [L.rScrew, 0], [L.rScrew, 0.005 * S], [L.rScrew * 0.65, 0.008 * S], [0, 0.008 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        const sc = makeMesh(`melodica_deck_screw_${sx > 0 ? 'r' : 'l'}`, screwGeo, matMetal);
        sc.position.set(sx * (L.bodyW * 0.45), L.upperH - 0.002 * S, L.deckZ - L.deckD * 0.30);
        melodicaHost.add(sc);
    }
    screwGeo.dispose();

    // 9. Rear Acoustic Exhaust Bay (-Z back face polish)
    const rearVent = markNamedPart(makeMesh(
        'melodica_rear_vent',
        makeRecessedPanel(L.bodyW * 0.56, L.upperH * 0.56, 0.026 * S, 0.012 * S, 0.016 * S, 0.004 * S),
        matLower
    ));
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.upperH * 0.48, -L.bodyD * 0.5 + 0.008 * S);
    melodicaHost.add(rearVent);

    // 10. Underside Hand-Grip Strap, Brackets & 4 Molded Rubber Feet (Back 3/4 & Underside Polish)
    const strapY = -L.lowerH + 0.002 * S;
    const strapPts = [
        [-L.bodyW * 0.24, strapY + 0.010 * S, -0.02 * S],
        [-L.bodyW * 0.14, strapY - 0.026 * S, -0.02 * S],
        [0, strapY - 0.034 * S, -0.02 * S],
        [L.bodyW * 0.14, strapY - 0.026 * S, -0.02 * S],
        [L.bodyW * 0.24, strapY + 0.010 * S, -0.02 * S]
    ];
    const handStrap = markNamedPart(makeMesh(
        'melodica_hand_strap',
        makeTaperedTube(strapPts, 0.018 * S, 16, 8, { profile: 'strap', aspect: 0.26, widthHint: [0, 0, 1] }),
        matRubber
    ));
    melodicaHost.add(handStrap);

    const strapBracketGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const br = makeMesh(`melodica_strap_bracket_${sx > 0 ? 'r' : 'l'}`, strapBracketGeo, matMetal);
        br.position.set(sx * (L.bodyW * 0.24), strapY + 0.005 * S, -0.02 * S);
        melodicaHost.add(br);
    }
    strapBracketGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, 0.012 * S], [L.rFoot * 0.92, 0.024 * S], [0, 0.024 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`melodica_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            ft.position.set(sx * (L.bodyW * 0.41), -L.lowerH - 0.014 * S, sz * (L.bodyD * 0.36));
            melodicaHost.add(ft);
        }
    }
    footGeo.dispose();

    // 11. Treble End (+X): Spring-Loaded Moisture Drain Valve Button (Prismatic Slide Joint)
    const drainPivot = markNamedPart(mountPivotAtLocal('drain_valve_pivot', melodicaHost, [L.bodyW * 0.5, 0.008 * S, -0.03 * S], {
        role: 'valve_button', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-0.012 * S, 0] }
    }));
    const drainCollarGeo = makeLatheProfile([
        [0, 0], [L.rButton * 1.15, 0], [L.rButton * 1.15, 0.014 * S], [L.rButton * 0.85, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const drainCollar = makeMesh('melodica_drain_collar', drainCollarGeo, matLower);
    drainCollar.rotation.z = -Math.PI * 0.5;
    drainCollar.position.set(-0.006 * S, 0, 0);
    const drainBtnGeo = makeLatheProfile([
        [0, 0], [L.rButton * 0.82, 0], [L.rButton * 0.82, 0.016 * S], [L.rButton * 0.65, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const drainBtn = makeMesh('melodica_drain_button', drainBtnGeo, matMetal);
    drainBtn.rotation.z = -Math.PI * 0.5;
    drainBtn.position.set(0.004 * S, 0, 0);
    drainPivot.add(drainCollar, drainBtn);
    drainCollarGeo.dispose();
    drainBtnGeo.dispose();

    // 12. Bass End (-X): Air Intake Brass Ferrule + Configurable Mouthpiece Assembly
    const intakeX = -L.bodyW * 0.5;
    const intakeY = 0.016 * S;
    const intakeZ = -0.028 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.15, 0], [L.rCollar * 1.15, 0.018 * S],
        [L.rCollar * 0.92, 0.024 * S], [L.rCollar * 0.92, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const intakeCollar = markNamedPart(makeMesh('melodica_intake_collar', collarGeo, matMetal));
    intakeCollar.rotation.z = Math.PI * 0.5;
    intakeCollar.position.set(intakeX + 0.010 * S, intakeY, intakeZ);
    melodicaHost.add(intakeCollar);
    collarGeo.dispose();

    const biteTipGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.036 * S, 0.007 * S, 2, 2.5, 0.78);

    if (mouthpieceStyle === 'flexible_hose') {
        const hosePivot = markNamedPart(makeBonePivot('hose_pivot', melodicaHost, [intakeX - 0.028 * S, intakeY, intakeZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
        }));
        const hosePts = [
            [0.012 * S, 0, 0],
            [-0.085 * S, 0.006 * S, 0.025 * S],
            [-0.175 * S, -0.018 * S, 0.115 * S],
            [-0.145 * S, -0.030 * S, 0.225 * S],
            [-0.045 * S, -0.012 * S, 0.275 * S],
            [0.040 * S, 0.004 * S, 0.295 * S]
        ];
        const hoseRig = makeSkinnedTube('melodica_flex_hose', hosePts, L.rHose, matHose, {
            boneCount: 4, bonePrefix: 'hose', parent: hosePivot, pinRoot: true, tubularSeg: 26, radialSeg: 10
        });

        // Accent compression rings mounted along hose bones
        const ringGeo = new THREE.TorusGeometry(L.rHose * 1.12, 0.0038 * S, 6, 12);
        for (let b = 0; b < hoseRig.bones.length; b++) {
            const ring = makeMesh(`melodica_hose_ring_${b + 1}`, ringGeo, matMetal);
            ring.rotation.y = Math.PI * 0.5;
            hoseRig.bones[b].add(ring);
        }
        ringGeo.dispose();

        // Ergonomic mouthpiece bite tip anchored on tipBone
        const tipFerrule = makeMesh('melodica_hose_tip_ferrule', makeRoundedBox(0.026 * S, 0.032 * S, 0.032 * S, 0.009 * S, 1, 2.5), matMetal);
        tipFerrule.position.set(hoseRig.tipLocalPos[0], hoseRig.tipLocalPos[1], hoseRig.tipLocalPos[2]);
        const tipBite = markNamedPart(makeMesh('melodica_mouthpiece_tip', biteTipGeo, matIvory));
        tipBite.position.set(hoseRig.tipLocalPos[0] + 0.030 * S, hoseRig.tipLocalPos[1], hoseRig.tipLocalPos[2] + 0.006 * S);
        hoseRig.tipBone.add(tipFerrule, tipBite);
    } else if (mouthpieceStyle === 'direct_short') {
        const directStemGeo = makeLatheProfile([
            [0, 0], [L.rCollar * 0.78, 0], [L.rCollar * 0.68, 0.042 * S], [0, 0.042 * S]
        ], 12);
        const directStem = makeMesh('melodica_direct_stem', directStemGeo, matHose);
        directStem.rotation.z = Math.PI * 0.5;
        directStem.position.set(intakeX - 0.026 * S, intakeY, intakeZ);
        const directTip = markNamedPart(makeMesh('melodica_mouthpiece_tip', biteTipGeo, matIvory));
        directTip.position.set(intakeX - 0.088 * S, intakeY, intakeZ);
        melodicaHost.add(directStem, directTip);
        directStemGeo.dispose();
    } else {
        const pipePts = [
            [intakeX - 0.024 * S, intakeY, intakeZ],
            [intakeX - 0.095 * S, intakeY + 0.012 * S, intakeZ + 0.018 * S],
            [intakeX - 0.135 * S, intakeY + 0.042 * S, intakeZ + 0.072 * S],
            [intakeX - 0.120 * S, intakeY + 0.056 * S, intakeZ + 0.140 * S]
        ];
        const curvedPipe = markNamedPart(makeMesh(
            'melodica_curved_pipe',
            makeTaperedTube(pipePts, [L.rHose * 1.1, L.rHose * 0.95, L.rHose * 0.88, L.rHose * 0.85], 18, 10),
            matMetal
        ));
        const pipeTip = markNamedPart(makeMesh('melodica_mouthpiece_tip', biteTipGeo, matIvory));
        pipeTip.position.set(intakeX - 0.118 * S, intakeY + 0.058 * S, intakeZ + 0.168 * S);
        pipeTip.rotation.y = Math.PI * 0.5;
        melodicaHost.add(curvedPipe, pipeTip);
    }
    biteTipGeo.dispose();

    // ---- Standard Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.melodicaY + L.upperH + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('mouthpiece_port', melodicaHost, [intakeX - 0.032 * S, intakeY, intakeZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port', 'vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_melodica_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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